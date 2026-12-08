#!/usr/bin/env python3
# Copyright 2026 Ego Hygiene
# SPDX-License-Identifier: MIT
"""Project reviewed public navigation independently of organization Core models.

No discovery, HTTP probes, provider mutation, freshness refresh or model synthesis
occurs here. Historical source declarations and publication records keep their
own clocks. The website owns rendering and consumes a pinned projection.
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SCHEMA = "egohygiene.repository-dashboard-directory/v1"
BASE = "a0152272f7fed5d04cc69ff39be39fb683b4f289"
INVENTORY_PATH = "docs/intelligence/repositories.source.json"
INVENTORY_SHA256 = "7576065e2e946aeb2f35be0dceecd3536956fc20333377cd4f844c72aaef9e86"
CATALOG_PATH = "catalog/public-repositories.json"
CATALOG_SHA256 = "3d45e21d319328aa4b8b05698481d2e65403bcc585d471fe5d394fcc74566201"
OUTPUT_PATH = "docs/intelligence/repository-directory.json"
REVISION = re.compile(r"[a-f0-9]{40}")
SHA256 = re.compile(r"[a-f0-9]{64}")
NAME = re.compile(r"egohygiene/(?:[a-z0-9][a-z0-9._-]*|\.github)")
SCOPE = {"kind": "fixed-reviewed-public-roster", "organization_total_claim": False,
         "model_evidence": False, "current_availability_checked": False}
EVIDENCE = {
    "organization": ("docs/reviews/2026-11-14-organization-navigation-live.json",
                     "86d77f9c93f0819bfebc6d031c7832fca710fa89699b6e0dd332b37d22506064"),
    "consumers": ("docs/reviews/2026-12-08-consumer-publication-evidence.json",
                  "58495c3231b596110534383454f274d766cdeebb951fc7a42f4ed12cf3aecb63"),
    "observations": ("docs/reviews/2026-12-08-directory-observations.json",
                     "7f820f3d7f197c6d26e088e82f0c2199ef1059b66628741edb481801af2490b6"),
}


def require(value, message="Repository directory admission denied"):
    if not value:
        raise ValueError(message)


def closed(value, keys):
    require(type(value) is dict and set(value) == set(keys))


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def document(raw):
    def unique(items):
        value = {}
        for key, item in items:
            require(key not in value, "Duplicate JSON member")
            value[key] = item
        return value
    return json.loads(raw.decode("utf-8", errors="strict"), object_pairs_hook=unique,
                      parse_constant=lambda _: require(False))


def read(relative, expected_sha256):
    path = ROOT / relative
    require(not any(item.is_symlink() for item in (path, *path.parents)))
    require(path.is_file() and 0 < path.stat().st_size <= 262144)
    raw = path.read_bytes()
    require(digest(raw) == expected_sha256, "Reviewed source digest differs")
    return document(raw)


def instant(value):
    require(type(value) is str and re.fullmatch(
        r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?Z", value))
    require(datetime.fromisoformat(value.replace("Z", "+00:00")).tzinfo == timezone.utc)


def safe_url(value, *, github=False):
    """Accept canonical public HTTPS destinations, without aliases or credentials."""
    require(type(value) is str and 0 < len(value) <= 2048)
    require(re.fullmatch(r"https://[a-z0-9.-]+/[A-Za-z0-9._~/-]*", value))
    url = urlsplit(value)
    require(not url.username and not url.password and url.port is None)
    require(not url.query and not url.fragment and ".." not in url.path.split("/"))
    if github:
        require(url.hostname == "github.com" and url.path.startswith("/egohygiene/"))
    else:
        require(url.hostname in {"egohygiene.io", "egohygiene.github.io"}
                or re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*\.egohygiene\.io", url.hostname))
    return value


def source_reference(path, sha256, observed_at):
    return {"repository": "egohygiene/.github", "revision": BASE, "path": path,
            "sha256": sha256, "observed_at": observed_at}


def publication_records():
    """Adapt pinned native publication evidence; never turn a GET into publication."""
    path, sha = EVIDENCE["organization"]
    packet = read(path, sha)
    require(packet["schema"] == "egohygiene.github.organization-navigation-live-review/v1alpha1")
    receipt = packet["actual_native_live_receipt"]
    require(packet["conclusion"] == "success" and packet["all44producer_bytes_unchanged"] is True)
    require(receipt["consumer_revision"] == packet["publisher_source"])
    require(receipt["run_id"] == str(packet["run_id"])
            and receipt["run_attempt"] == str(packet["run_attempt"]))
    require(receipt["publication_sha256"] == packet["publication_sha256"])
    require(receipt["target"] == {
        "origin": "https://egohygiene.github.io", "base_path": "/.github/"})
    organization = {
        "url": packet["canonical_url"],
        "observed_at": receipt["verified_at"], "source_revision": packet["publisher_source"],
        "run_id": packet["run_id"], "run_attempt": packet["run_attempt"],
        "evidence": source_reference(path, sha, receipt["verified_at"]),
    }
    records = {"egohygiene/.github": organization}
    path, sha = EVIDENCE["consumers"]
    packet = read(path, sha)
    require(packet["record_type"] == "repository-intelligence-publication-acceptance-review")
    require(packet["native_provenance_helper"]["both_retained_receipts_native_replay_exit"] == 0)
    destinations = {"egohygiene/akashic": "https://akashic.egohygiene.io/intelligence/",
                    "egohygiene/empathy": "https://egohygiene.github.io/empathy/intelligence/"}
    require({row["repository"] for row in packet["consumers"]} == set(destinations))
    for published in packet["consumers"]:
        name = published["repository"]
        require(published["all_required_publication_jobs"].startswith("success (")
                and published["live"]["content_bytes_equal"] is True)
        observed = published["live"]["observed_at_utc"].replace("+00:00", "Z")
        records[name] = {"url": destinations[name], "observed_at": observed,
            "source_revision": published["source"], "run_id": published["run"],
            "run_attempt": published["attempt"], "evidence": source_reference(path, sha, observed)}
    observations = read(*EVIDENCE["observations"])
    require(observations["schema"] == "egohygiene.github.repository-directory-observations/v1")
    require({row["repository"] for row in observations["publications"]} == set(records))
    for row in observations["publications"]:
        record = records[row["repository"]]
        require(all(row[key] == record[key] for key in
                    ("url", "observed_at", "source_revision", "run_id", "run_attempt")))
        require(row["provider_readback"]["head_sha"] == record["source_revision"]
                and row["provider_readback"]["conclusion"] == "success"
                and row["provider_readback"]["status"] == "completed"
                and row["current_transport_source_matches"] is True)
    return records


def availability_records(inventory):
    path, sha = EVIDENCE["observations"]
    packet = read(path, sha)
    admitted = {row["repo"]: row for row in inventory["repositories"] if row["visibility"] == "public"}
    records = {}
    for row in packet["transport"]:
        name = row["repository"]
        require(name in admitted and name not in records)
        require(row["url"] == declared_dashboard(admitted[name]))
        instant(row["observed_at"])
        state, status = row["state"], row["status_code"]
        require(state in {"reachable", "unavailable", "unchecked"})
        if state == "reachable":
            require(type(status) is int and status == 200 and SHA256.fullmatch(row["sha256"]))
        elif state == "unavailable":
            require(type(status) is int and 300 <= status <= 599)
        else:
            require(status is None)
        records[name] = {"state": state, "status_code": status,
            "observed_at": row["observed_at"], "evidence": source_reference(path, sha, row["observed_at"])}
    return records


def declared_dashboard(row):
    """A source-declared route is useful navigation; it is not publication proof."""
    if row["repository_intelligence"]["state"] != "pages-composition-source-declared":
        return None
    pages = row["declared_pages"]
    origin, base = pages["origin"], pages["base_path"]
    if not origin:
        return None
    if base:
        return safe_url(origin + base + "intelligence/")
    if "/intelligence/" in pages.get("required_routes", []):
        return safe_url(origin + "/intelligence/")
    return None


def recorded_publication(name, record):
    return {"state": "recorded", "observed_at": record["observed_at"],
        "source_revision": record["source_revision"],
        "run_url": f"https://github.com/{name}/actions/runs/{record['run_id']}",
        "run_attempt": record["run_attempt"], "evidence": record["evidence"]}


def build():
    inventory = read(INVENTORY_PATH, INVENTORY_SHA256)
    require(inventory["schema"] == "egohygiene.organization-home-repository-source-inventory/v1"
            and inventory["organization"] == "egohygiene" and inventory["visibility"] == "public")
    records = publication_records()
    availability = availability_records(inventory)
    entries = []
    for row in inventory["repositories"]:
        require(row["visibility"] == "public")
        name = row["repo"]
        recorded = records.get(name)
        declared = declared_dashboard(row)
        publication = {"state": "unknown", "observed_at": None, "source_revision": None,
                       "run_url": None, "run_attempt": None, "evidence": None}
        url = declared
        if recorded:
            url = recorded["url"]
            publication = recorded_publication(name, recorded)
        entries.append({"repository": name, "repository_id": row["repository_id"],
            "repository_url": row["source_urls"]["repository"],
            "source_observation": {"revision": row["source_commit"],
                "observed_at": row["observed_at"], "state": row["repository_intelligence"]["state"]},
            "dashboard": {"url": url, "link_state": "publication-recorded" if recorded else
                "source-declared" if declared else "unknown", "publication": publication,
                "availability": availability.get(name, {"state": "unchecked", "status_code": None,
                    "observed_at": None, "evidence": None})}})
    scope = inventory["scope"]
    result = {"schema": SCHEMA, "scope": SCOPE.copy(),
        "catalog": {"repository": scope["source_repository"], "revision": scope["source_revision"],
            "path": scope["source_path"], "sha256": scope["source_sha256"],
            "observed_at": scope["catalog_observed_at"]},
        "source_inventory": source_reference(INVENTORY_PATH, INVENTORY_SHA256, inventory["observed_at"]),
        "entries": sorted(entries, key=lambda row: row["repository"])}
    validate(result)
    require(set(records) <= {row["repository"] for row in entries})
    return result


def validate(value):
    closed(value, ("schema", "scope", "catalog", "source_inventory", "entries"))
    require(value["schema"] == SCHEMA and value["scope"] == SCOPE)
    for key in ("catalog", "source_inventory"):
        source = value[key]
        closed(source, ("repository", "revision", "path", "sha256", "observed_at"))
        require(NAME.fullmatch(source["repository"]) and REVISION.fullmatch(source["revision"])
                and SHA256.fullmatch(source["sha256"]))
        require(source["path"] in {"catalog/public-repositories.json", INVENTORY_PATH})
        instant(source["observed_at"])
    require(type(value["entries"]) is list and 0 < len(value["entries"]) <= 1000)
    inventory = read(INVENTORY_PATH, INVENTORY_SHA256)
    scope = inventory["scope"]
    catalog = read(CATALOG_PATH, CATALOG_SHA256)
    require(catalog["organization"] == "egohygiene" and scope["source_sha256"] == CATALOG_SHA256)
    public = {row["full_name"]: row for row in catalog["repositories"] if row["visibility"] == "public"}
    require({row["repo"] for row in inventory["repositories"] if row["visibility"] == "public"} == set(public))
    require(value["catalog"] == {"repository": scope["source_repository"],
        "revision": scope["source_revision"], "path": scope["source_path"],
        "sha256": scope["source_sha256"], "observed_at": scope["catalog_observed_at"]})
    require(value["source_inventory"] == source_reference(
        INVENTORY_PATH, INVENTORY_SHA256, inventory["observed_at"]))
    admitted = {row["repo"]: row for row in inventory["repositories"] if row["visibility"] == "public"}
    records = publication_records()
    availability = availability_records(inventory)
    names, ids = set(), set()
    for row in value["entries"]:
        closed(row, ("repository", "repository_id", "repository_url", "source_observation", "dashboard"))
        name = row["repository"]
        require(type(name) is str and NAME.fullmatch(name) and name not in names)
        require(name in admitted)
        source_row = admitted[name]
        require(type(row["repository_id"]) is int and row["repository_id"] > 0
                and row["repository_id"] not in ids and row["repository_id"] == source_row["repository_id"])
        require(row["repository_id"] == public[name]["repository_id"])
        names.add(name)
        ids.add(row["repository_id"])
        require(safe_url(row["repository_url"], github=True) == f"https://github.com/{name}")
        source = row["source_observation"]
        closed(source, ("revision", "observed_at", "state"))
        require(REVISION.fullmatch(source["revision"]))
        instant(source["observed_at"])
        require(source["state"] in {"pages-composition-source-declared", "artifact-or-preview-source-declared",
                                     "not-declared-in-inspected-source"})
        require(source == {"revision": source_row["source_commit"], "observed_at": source_row["observed_at"],
                           "state": source_row["repository_intelligence"]["state"]})
        dashboard = row["dashboard"]
        closed(dashboard, ("url", "link_state", "publication", "availability"))
        require(dashboard["availability"] == availability.get(name, {"state": "unchecked",
                "status_code": None, "observed_at": None, "evidence": None}))
        require(dashboard["link_state"] in {"publication-recorded", "source-declared", "unknown"})
        record = records.get(name)
        declared = declared_dashboard(source_row)
        require(dashboard["link_state"] == ("publication-recorded" if record else
                "source-declared" if declared else "unknown"))
        require(dashboard["url"] == (record["url"] if record else declared))
        if dashboard["link_state"] == "unknown":
            require(dashboard["url"] is None)
        else:
            safe_url(dashboard["url"])
        publication = dashboard["publication"]
        closed(publication, ("state", "observed_at", "source_revision", "run_url", "run_attempt", "evidence"))
        if dashboard["link_state"] != "publication-recorded":
            require(publication == {"state": "unknown", "observed_at": None, "source_revision": None,
                "run_url": None, "run_attempt": None, "evidence": None})
        else:
            require(record is not None and publication == recorded_publication(name, record))
            require(publication["state"] == "recorded" and REVISION.fullmatch(publication["source_revision"]))
            instant(publication["observed_at"])
            require(type(publication["run_attempt"]) is int and publication["run_attempt"] > 0)
            safe_url(publication["run_url"], github=True)
            require(re.fullmatch(rf"https://github\.com/{re.escape(name)}/actions/runs/[1-9][0-9]*",
                                 publication["run_url"]))
            evidence = publication["evidence"]
            closed(evidence, ("repository", "revision", "path", "sha256", "observed_at"))
            require(evidence["repository"] == "egohygiene/.github"
                    and REVISION.fullmatch(evidence["revision"]) and SHA256.fullmatch(evidence["sha256"]))
            require(evidence["path"] in {item[0] for item in EVIDENCE.values()})
            instant(evidence["observed_at"])
            require(evidence["observed_at"] == publication["observed_at"])
    require([row["repository"] for row in value["entries"]] == sorted(names))
    require(names == set(admitted))


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, allow_nan=False, indent=2) + "\n").encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Require the committed exact projection")
    args = parser.parse_args()
    try:
        expected = encoded(build())
        if args.check:
            require((ROOT / OUTPUT_PATH).read_bytes() == expected, "Repository directory projection differs")
        else:
            (ROOT / OUTPUT_PATH).write_bytes(expected)
    except (OSError, ValueError, KeyError, TypeError, OverflowError) as error:
        print(f"Repository directory rejected: {error}", file=sys.stderr)
        return 1
    print(f"Repository directory {'verified' if args.check else 'projected'}: {digest(expected)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
