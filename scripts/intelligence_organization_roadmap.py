"""Project an already hash-bound saved model through the pinned native owner.

Called only by the build-time Node loader with its private verified capsule copy.
No provider requests, raw model publication, or human approval authentication.
"""
from __future__ import annotations

import importlib
import json
from pathlib import Path
import sys
from types import ModuleType


def project(value, owner_revision, input_sha):
    document = value["strategy"]["document"]
    sources = {row["id"]: row for row in document["sources"]}

    def source(row):
        return {"id": row["id"], "repository": row["repository"], "revision": row.get("revision"),
                "url": row.get("url"), "observedAt": row.get("observed_at"),
                "assertion": row["assertion"], "freshness": row["freshness"]}

    def reference(row):
        return {"id": row["id"], "repository": row["repository"], "title": row["title"],
                "kind": row["kind"], "state": row["state"], "assertion": row["assertion"],
                "freshness": row["freshness"], "url": row.get("canonical_url")}

    nodes = []
    for row in value["repository_nodes"]:
        observed = row["observation"]
        observation = None
        if observed is not None:
            step = observed["step"]
            evidence = observed["evidence"]
            observation = {"snapshotId": observed["snapshot_id"],
                "entity": reference(step["entity"]) if step else None,
                "outcome": step["outcome"] if step else None,
                "criteria": step["exit_criteria"] if step else [],
                "issueReferences": step["issue_references"] if step else [],
                "sources": [source(item) for item in observed["source_provenance"]],
                "evidence": [reference(item) for item in evidence["entities"]] if evidence else [],
                "truncated": evidence["truncated"] if evidence else False}
        nodes.append({"id": row["id"], "repository": row["repository"], "key": row["key"],
            "resolution": row["resolution"], "expectedSources": [source(sources[key]) for key in row["expected_source_ids"]],
            "observation": observation})
    initiatives = []
    for row in value["initiatives"]:
        rich = row["extensions"]["egohygiene.organization-roadmap"]
        initiatives.append({"id": row["id"], "title": rich["title"], "outcome": rich["outcome"],
            "state": rich["state"], "horizon": rich["horizon"], "assertion": rich["assertion"],
            "freshness": rich["freshness"], "review": "not_recorded" if rich["review"] is None else "source_declared",
            "repositoryNodeIds": row["repository_node_ids"], "sourceUrl": value["strategy"]["source"]["url"]})
    partial = any(node["resolution"] != "matched" for node in nodes)
    return {"state": "partial" if partial else "available", "code": "PARTIAL" if partial else "READY",
        "snapshotId": value["snapshot_id"], "inputSha256": input_sha, "asOf": value["as_of"],
        "contractVersion": value["contract_version"], "ownerRevision": owner_revision,
        "ownerStatus": value["owner_contract"]["status"], "approval": None,
        "strategy": {"sourceUrl": value["strategy"]["source"]["url"],
            "repository": value["strategy"]["source"]["repository"],
            "revision": value["strategy"]["source"]["revision"],
            "updatedAt": document["updated_at"], "state": document["status"]},
        "initiatives": initiatives, "nodes": nodes,
        "relationships": [{key: edge[key] for key in ("id", "type", "source", "target", "direction", "assertion", "freshness")} for edge in value["relationships"]],
        "conditionalParallelLayers": value["views"]["dependencies"]["conditional_parallel_layers"],
        "executionEligibility": value["views"]["dependencies"]["execution_eligibility"],
        "unresolvedReviewIds": value["views"]["human_review"]["unresolved"], "driftCount": len(value["views"]["drift"])}


def main():
    capsule, revision, checksum = sys.argv[1:]
    package = ModuleType("observatory")
    package.__path__ = [str(Path(capsule) / "src/observatory")]
    sys.modules["observatory"] = package
    native = importlib.import_module("observatory.organization_roadmap")
    value = native.validate_organization_roadmap(json.load(sys.stdin))
    print(json.dumps(project(value, revision, checksum), ensure_ascii=True, separators=(",", ":")))


if __name__ == "__main__":
    try:
        main()
    except Exception:
        # Provider paths and native diagnostics stay outside browser data.
        raise SystemExit("Organization roadmap input is incompatible") from None
