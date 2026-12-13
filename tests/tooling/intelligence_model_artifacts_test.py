"""Process state and exact owner execution; no network or real provider credentials."""
import importlib.util
import json
import marshal
import os
from pathlib import Path
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
import io
import zipfile
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[2]
SPEC = importlib.util.spec_from_file_location(
    "intelligence_model_artifacts_test_subject", ROOT / "scripts/intelligence_model_artifacts.py")
SUBJECT = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(SUBJECT)


class ProviderStateBoundary(unittest.TestCase):
    def test_github_cli_state_stays_in_private_capture_workspace(self):
        with tempfile.TemporaryDirectory(prefix="ri-gh-state-test-") as directory:
            temporary = Path(directory)
            checkout = temporary / "checkout"
            private = temporary / "private"
            binaries = temporary / "bin"
            for path in (checkout, private, binaries):
                path.mkdir(mode=0o700)
            gh = binaries / "gh"
            gh.write_text(f"#!{sys.executable}\n" + '''import json, os, pathlib, sys
state = pathlib.Path(os.environ.get("XDG_STATE_HOME", ".local/state"))
device = state / "gh/device-id"
device.parent.mkdir(parents=True, exist_ok=True)
device.write_text("test-device-id")
print(json.dumps({"arguments": sys.argv[1:], "home_present": "HOME" in os.environ}))
''')
            gh.chmod(0o700)
            environment = {"PATH": str(binaries), "GH_TOKEN": "test-only-token"}
            # Demonstrate the observed newer-gh fallback without touching source.
            subprocess.run([str(gh), "api"], cwd=checkout, env=environment,
                           stdout=subprocess.DEVNULL, check=True, timeout=5)
            self.assertEqual((checkout / ".local/state/gh/device-id").read_text(), "test-device-id")
            # The actual provider must keep its process state outside a clean checkout.
            clean_checkout = temporary / "clean-checkout"
            clean_checkout.mkdir(mode=0o700)
            previous = Path.cwd()
            try:
                os.chdir(clean_checkout)
                with patch.dict(os.environ, environment, clear=True):
                    raw = SUBJECT.Provider(private).capture(
                        "audits", "/repos/egohygiene/.github", "repository.json")
            finally:
                os.chdir(previous)
            self.assertEqual(list(clean_checkout.iterdir()), [])
            self.assertEqual((private / "gh-state/gh/device-id").read_text(), "test-device-id")
            self.assertEqual(json.loads(raw), {"arguments": [
                "api", "--hostname", "github.com", "--method", "GET", "/repos/egohygiene/.github"],
                "home_present": False})
            self.assertEqual((private / "transport/audits/repository.json").read_bytes(), raw)


class RetainedOwnerBoundary(unittest.TestCase):
    def capsule(self, root):
        source = ROOT / "contracts/organization-intelligence/model-selection"
        target = root / "owner"
        target.mkdir()
        for name in ("input-lock.json", "review_feed_contract.py"):
            shutil.copyfile(source / name, target / name)
        return target

    def test_timestamp_valid_bytecode_cannot_replace_checked_owner(self):
        with tempfile.TemporaryDirectory(prefix="ri-owner-cache-") as directory:
            capsule = self.capsule(Path(directory))
            source = capsule / "review_feed_contract.py"
            raw = source.read_bytes()
            cache = Path(importlib.util.cache_from_source(str(source)))
            cache.parent.mkdir()
            header = importlib.util.MAGIC_NUMBER + struct.pack(
                "<III", 0, int(source.stat().st_mtime), len(raw))
            poisoned = compile("raise RuntimeError('unchecked-owner-cache')", str(source), "exec")
            cache.write_bytes(header + marshal.dumps(poisoned))
            spec = importlib.util.spec_from_file_location("ordinary_owner_cache_control", source)
            module = importlib.util.module_from_spec(spec)
            with self.assertRaisesRegex(RuntimeError, "unchecked-owner-cache"):
                spec.loader.exec_module(module)
            contract, pin = SUBJECT.review_contract(capsule)
            self.assertEqual(contract.SCHEMA, "egohygiene.relay.typed-review-feed-receipt/v1")
            self.assertEqual(SUBJECT.digest(raw), pin["helper"]["sha256"])

    def test_source_swap_after_verification_uses_retained_owner_bytes(self):
        with tempfile.TemporaryDirectory(prefix="ri-owner-swap-") as directory:
            capsule = self.capsule(Path(directory))
            source = capsule / "review_feed_contract.py"
            original = SUBJECT.read
            def read_then_swap(path, maximum=SUBJECT.MAX_JSON):
                raw = original(path, maximum)
                if path == source:
                    source.write_text("raise RuntimeError('unchecked-owner-source')\n")
                return raw
            with patch.object(SUBJECT, "read", side_effect=read_then_swap):
                contract, _pin = SUBJECT.review_contract(capsule)
            self.assertEqual(contract.SCHEMA, "egohygiene.relay.typed-review-feed-receipt/v1")

    def test_changed_owner_source_fails_before_execution(self):
        with tempfile.TemporaryDirectory(prefix="ri-owner-pin-") as directory:
            capsule = self.capsule(Path(directory))
            source = capsule / "review_feed_contract.py"
            source.write_text("raise RuntimeError('unchecked-owner-source')\n")
            with self.assertRaises(SUBJECT.SelectionError):
                SUBJECT.review_contract(capsule)


class CurrentPublicScope(unittest.TestCase):
    def capsule(self, root):
        source = ROOT / "contracts/organization-intelligence/export/public-scope"
        target = root / "public-scope"
        shutil.copytree(source, target)
        return target

    def test_current_scope_is_native_public30_without_repinning_historical_reviews(self):
        old = ROOT / "contracts/organization-intelligence/reviews/input-lock.json"
        before = old.read_bytes()
        with patch.object(SUBJECT.Provider, "capture", side_effect=AssertionError("no provider lookup")):
            result = SUBJECT.public_scope()
        self.assertEqual(len(result["repositories"]), 30)
        names = {row["full_name"] for row in result["repositories"]}
        self.assertTrue({"egohygiene/deckystream", "egohygiene/ethics"} <= names)
        self.assertEqual(result["admission"]["artifact_sha256"],
            "3d45e21d319328aa4b8b05698481d2e65403bcc585d471fe5d394fcc74566201")
        self.assertEqual(json.loads(before)["admission"]["artifact_sha256"],
            "af9c7186ded0bb57b18741eaa5905314b96d6adb03736946c868e0fc4aa50b26")
        self.assertEqual(old.read_bytes(), before)

    def test_helper_cannot_self_reauthorize_changed_execution_bytes(self):
        with tempfile.TemporaryDirectory(prefix="ri-current-owner-") as directory:
            capsule = self.capsule(Path(directory))
            path = capsule / "tools/public_inventory.py"
            path.write_text("raise RuntimeError('untrusted owner')\n")
            lock = json.loads((capsule / "input-lock.json").read_bytes())
            lock["files"]["tools/public_inventory.py"] = SUBJECT.digest(path.read_bytes())
            (capsule / "input-lock.json").write_text(json.dumps(lock))
            with self.assertRaises(SUBJECT.SelectionError):
                SUBJECT.public_scope(capsule)

    def test_coherent_unreviewed_catalog_and_lock_are_denied_before_provider_lookup(self):
        with tempfile.TemporaryDirectory(prefix="ri-forged-public-scope-") as directory:
            root = Path(directory)
            capsule = root / "contracts/organization-intelligence/export/public-scope"
            shutil.copytree(ROOT / "contracts/organization-intelligence/export/public-scope", capsule)
            catalog_path = capsule / "catalog/public-repositories.json"
            catalog = json.loads(catalog_path.read_bytes())
            row = json.loads(json.dumps(catalog["repositories"][0]))
            row.update(name="unreviewed-probe", full_name="egohygiene/unreviewed-probe",
                source_url="https://github.com/egohygiene/unreviewed-probe", repository_id=9007199254740000)
            catalog["repositories"].append(row)
            catalog["repositories"].sort(key=lambda item: item["full_name"])
            catalog_path.write_bytes(SUBJECT.encoded(catalog))
            lock_path = capsule / "input-lock.json"
            lock = json.loads(lock_path.read_bytes())
            lock["revision"] = "f" * 40
            lock["files"]["catalog/public-repositories.json"] = SUBJECT.digest(catalog_path.read_bytes())
            lock_path.write_bytes(SUBJECT.encoded(lock))
            with patch.object(SUBJECT, "ROOT", root), patch.object(SUBJECT.Provider, "capture") as lookup:
                with self.assertRaises(SUBJECT.SelectionError):
                    SUBJECT.public_names()
                lookup.assert_not_called()

    def test_retained_helper_ignores_valid_bytecode_cache(self):
        with tempfile.TemporaryDirectory(prefix="ri-current-owner-cache-") as directory:
            capsule = self.capsule(Path(directory))
            source = capsule / "tools/public_inventory.py"
            raw = source.read_bytes()
            cache = Path(importlib.util.cache_from_source(str(source)))
            cache.parent.mkdir()
            cache.write_bytes(importlib.util.MAGIC_NUMBER + struct.pack(
                "<III", 0, int(source.stat().st_mtime), len(raw)) + marshal.dumps(
                compile("raise RuntimeError('unchecked cache')", str(source), "exec")))
            loader = importlib.util.spec_from_file_location("ordinary_current_scope_cache", source)
            with self.assertRaisesRegex(RuntimeError, "unchecked cache"):
                loader.loader.exec_module(importlib.util.module_from_spec(loader))
            self.assertEqual(len(SUBJECT.public_scope(capsule)["repositories"]), 30)

    def test_retained_bytes_survive_source_replacement_after_checking(self):
        with tempfile.TemporaryDirectory(prefix="ri-current-owner-swap-") as directory:
            capsule = self.capsule(Path(directory))
            source = capsule / "tools/public_inventory.py"
            original = SUBJECT.read
            def replace_after_read(path, maximum=SUBJECT.MAX_JSON):
                raw = original(path, maximum)
                if path == source:
                    source.write_text("raise RuntimeError('reopened source')\n")
                return raw
            with patch.object(SUBJECT, "read", side_effect=replace_after_read):
                self.assertEqual(len(SUBJECT.public_scope(capsule)["repositories"]), 30)

    def test_wrong_catalog_bytes_and_protected_projection_fail_closed(self):
        with tempfile.TemporaryDirectory(prefix="ri-current-scope-") as directory:
            capsule = self.capsule(Path(directory))
            catalog = capsule / "catalog/public-repositories.json"
            original = catalog.read_bytes()
            catalog.write_bytes(original + b" ")
            with self.assertRaises(SUBJECT.SelectionError):
                SUBJECT.public_scope(capsule)
            value = json.loads(original)
            value["repositories"].append({"visibility": "private", "full_name": "protected-marker"})
            catalog.write_bytes(SUBJECT.encoded(value))
            lock = json.loads((capsule / "input-lock.json").read_bytes())
            lock["files"]["catalog/public-repositories.json"] = SUBJECT.digest(catalog.read_bytes())
            (capsule / "input-lock.json").write_bytes(SUBJECT.encoded(lock))
            with self.assertRaises(SUBJECT.SelectionError):
                SUBJECT.public_scope(capsule)

    def test_cli_returns_only_the_same_public_scope(self):
        command = [sys.executable, "-I", str(ROOT / "scripts/intelligence_model_artifacts.py"), "public-scope"]
        result = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True, timeout=10)
        self.assertEqual(json.loads(result.stdout), SUBJECT.public_scope())
        self.assertEqual(result.stderr, b"")


class ArtifactAgeBoundary(unittest.TestCase):
    """Synthetic transport controls, not provider executions or model evidence."""
    def fixture(self, *, branch="main"):
        archive = io.BytesIO()
        with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as output:
            output.writestr("fleet-artifact.json", b"{}")
        raw = archive.getvalue()
        selected = {"producer_repository": "egohygiene/relay", "producer_revision": "a" * 40,
            "workflow_path": ".github/workflows/fixture.yml", "run_id": 1, "run_attempt": 1,
            "artifact_id": 2, "artifact_name": "fixture", "archive_sha256": SUBJECT.digest(raw),
            "maximum_age_seconds": 3600}
        values = {
            "repository.json": {"full_name": "egohygiene/relay", "private": False,
                "visibility": "public", "default_branch": "main", "id": 3},
            "run.json": {"id": 1, "run_attempt": 1, "head_sha": "a" * 40, "head_branch": branch,
                "event": "workflow_dispatch", "status": "completed", "conclusion": "success",
                "path": selected["workflow_path"], "head_repository": {"full_name": "egohygiene/relay"},
                "run_started_at": "2026-12-08T00:00:00Z", "updated_at": "2026-12-08T00:00:02Z"},
            "artifact.json": {"id": 2, "name": "fixture", "expired": False,
                "digest": "sha256:" + SUBJECT.digest(raw), "size_in_bytes": len(raw),
                "workflow_run": {"id": 1, "head_sha": "a" * 40},
                "created_at": "2026-12-08T00:00:01Z", "expires_at": "2026-12-10T00:00:00Z"},
        }
        return selected, {name: SUBJECT.encoded(value) for name, value in values.items()}, raw

    def test_known_old_artifact_is_stale_before_downloading_any_blob(self):
        selected, values, _raw = self.fixture()
        calls = []
        def capture(module, endpoint, name, maximum=SUBJECT.MAX_JSON):
            calls.append(name)
            self.assertNotEqual(name, "archive.zip", "an already stale artifact must not require blob access")
            return values[name]
        with tempfile.TemporaryDirectory() as directory:
            provider = SUBJECT.Provider(Path(directory))
            with patch.object(provider, "capture", side_effect=capture):
                with self.assertRaises(SUBJECT.SelectionError) as error:
                    provider.acquire("core", selected, SUBJECT.instant("2026-12-08T01:00:02Z"))
        self.assertEqual(error.exception.code, "INPUT_STALE")
        self.assertEqual(calls, ["repository.json", "run.json", "artifact.json"])

    def test_age_equality_keeps_the_existing_inclusive_policy(self):
        selected, values, raw = self.fixture()
        def capture(module, endpoint, name, maximum=SUBJECT.MAX_JSON):
            return raw if name == "archive.zip" else values[name]
        with tempfile.TemporaryDirectory() as directory:
            provider = SUBJECT.Provider(Path(directory))
            with patch.object(provider, "capture", side_effect=capture):
                files, created, identity = provider.acquire(
                    "core", selected, SUBJECT.instant("2026-12-08T01:00:01Z"))
        self.assertEqual(files, {"fleet-artifact.json": b"{}"})
        self.assertEqual(created, SUBJECT.instant("2026-12-08T00:00:01Z"))
        self.assertEqual(identity["repository_id"], 3)

    def test_real_branch_rule_is_not_relaxed_by_artifact_or_freshness_options(self):
        selected, values, _raw = self.fixture(branch="review-candidate")
        calls = []
        def capture(module, endpoint, name, maximum=SUBJECT.MAX_JSON):
            calls.append(name)
            return values[name]
        with tempfile.TemporaryDirectory() as directory:
            provider = SUBJECT.Provider(Path(directory))
            with patch.object(provider, "capture", side_effect=capture):
                with self.assertRaises(SUBJECT.SelectionError):
                    provider.acquire("core", selected, SUBJECT.instant("2026-12-08T01:00:01Z"))
        self.assertEqual(calls, ["repository.json", "run.json"])


class RoadmapV2Boundary(unittest.TestCase):
    """Synthetic selected transport controls; these are not provider observations."""
    def selection(self, version=2):
        return {"schema": SUBJECT.SCHEMA_V2 if version == 2 else SUBJECT.SCHEMA,
            "contract_version": SUBJECT.VERSION, "visibility": "public", "target": SUBJECT.TARGET,
            "as_of": "2026-12-10T06:00:00Z", "modules": dict.fromkeys(SUBJECT.MODULES),
            "publications": None, **({SUBJECT.ROADMAP: None} if version == 2 else {})}

    def selected(self, raw):
        return {"visibility": "public", "producer_repository": "egohygiene/observatory",
            "producer_revision": "a" * 40, "workflow_path": ".github/workflows/fixture.yml",
            "run_id": 1, "run_attempt": 1, "artifact_id": 2, "artifact_name": "fixture",
            "archive_sha256": "b" * 64, "manifest_sha256": SUBJECT.digest(raw),
            "maximum_age_seconds": 86400}

    def prepare(self, root, value, **changes):
        path = root / "selection.json"
        path.write_bytes(SUBJECT.encoded(value))
        output = root / "workspace"
        args = type("Args", (), {"selection": path, "selection_sha256": SUBJECT.digest(path.read_bytes()),
            "output": output, "capture_root": None, "github_output": None, **changes})()
        SUBJECT.prepare(args)
        return output, json.loads((output / "export-request.json").read_bytes()), json.loads((output / "selection-state.json").read_bytes())

    def test_v2_absence_is_explicit_and_v1_request_bytes_are_preserved(self):
        for version in (1, 2):
            with self.subTest(version=version), tempfile.TemporaryDirectory() as directory:
                with patch.object(SUBJECT.Provider, "acquire", side_effect=AssertionError("no provider lookup")):
                    _, request, state = self.prepare(Path(directory), self.selection(version))
                expected = {"schema": f"egohygiene.website.organization-intelligence-export-request/v{version}",
                    "contract_version": SUBJECT.VERSION, "target": SUBJECT.TARGET,
                    "as_of": "2026-12-10T06:00:00Z", "models": dict.fromkeys(SUBJECT.MODULES),
                    "module_as_of": dict.fromkeys(SUBJECT.MODULES),
                    **({SUBJECT.ROADMAP: None} if version == 2 else {})}
                self.assertEqual(SUBJECT.encoded(request), SUBJECT.encoded(expected))
                self.assertEqual(set(state["modules"]), set(SUBJECT.MODULES))
                self.assertEqual(SUBJECT.ROADMAP in state, version == 2)

    def test_selected_roadmap_keeps_original_bytes_clock_and_owner_boundary(self):
        raw = SUBJECT.encoded({"schema": "egohygiene.observatory.organization-roadmap/v1",
            "visibility": "public", "contract_version": SUBJECT.VERSION, "as_of": "2026-12-10T05:37:36Z"})
        value = self.selection()
        value[SUBJECT.ROADMAP] = self.selected(raw)
        with tempfile.TemporaryDirectory() as directory:
            with patch.object(SUBJECT.Provider, "acquire", return_value=(
                    {"organization-roadmap.json": raw}, SUBJECT.instant("2026-12-10T05:38:00Z"), {})):
                output, request, state = self.prepare(Path(directory), value)
            self.assertEqual((output / request[SUBJECT.ROADMAP]["path"]).read_bytes(), raw)
            self.assertEqual(request[SUBJECT.ROADMAP]["as_of"], "2026-12-10T05:37:36Z")
            self.assertEqual(set(request["module_as_of"]), set(SUBJECT.MODULES))
            self.assertEqual(state[SUBJECT.ROADMAP]["source"]["repository"], "egohygiene/observatory")

    def test_protected_selector_is_ignored_before_provider_or_extra_field_validation(self):
        value = self.selection()
        value[SUBJECT.ROADMAP] = {"visibility": "private", "producer_repository": "protected-marker", "bad": object().__class__.__name__}
        with tempfile.TemporaryDirectory() as directory:
            with patch.object(SUBJECT.Provider, "acquire", side_effect=AssertionError("no provider lookup")):
                _, request, state = self.prepare(Path(directory), value)
        self.assertIsNone(request[SUBJECT.ROADMAP])
        self.assertNotIn("protected-marker", json.dumps(state))

    def test_roadmap_archive_is_one_exact_regular_file(self):
        for names, accepted in [(["organization-roadmap.json"], True),
                (["organization-roadmap.json", "extra.json"], False), (["fleet.json"], False)]:
            buffer = io.BytesIO()
            with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as zipped:
                for name in names:
                    zipped.writestr(name, b"{}")
            if accepted:
                self.assertEqual(SUBJECT.archive(buffer.getvalue(), SUBJECT.ROADMAP), {"organization-roadmap.json": b"{}"})
            else:
                with self.assertRaises(SUBJECT.SelectionError):
                    SUBJECT.archive(buffer.getvalue(), SUBJECT.ROADMAP)

    def test_crossed_v2_manifest_module_clocks_are_denied(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output, request, _staging = self.prepare(root, self.selection())
            native = {"state": "unavailable", "schema": "egohygiene.observatory.organization-roadmap/v1",
                "contract_version": SUBJECT.VERSION, "input_sha256": None, "presentation_sha256": None,
                "as_of": None, "owner": {"repository": "egohygiene/observatory", "revision": None}}
            manifest = {"schema": "egohygiene.website.organization-intelligence-export/v2",
                "visibility": "public", "publication": "review-only", "target": SUBJECT.TARGET,
                "producer": {"repository": "egohygiene/egohygiene.io", "revision": "a" * 40},
                "as_of": request["as_of"], "module_as_of": {**request["module_as_of"], "core": "2026-12-10T05:00:00Z"},
                "models": {key: {"state": "unavailable", "presentation_sha256": None} for key in SUBJECT.MODULES},
                SUBJECT.ROADMAP: native}
            manifest_path = root / "manifest.json"
            manifest_path.write_bytes(SUBJECT.encoded(manifest))
            evidence = root / "evidence.json"
            evidence.write_bytes(SUBJECT.encoded({"export_manifest_sha256": SUBJECT.digest(manifest_path.read_bytes()),
                "models": {key: {"presentation_state": "unavailable"} for key in SUBJECT.MODULES},
                SUBJECT.ROADMAP: {"presentation_state": "unavailable"}}))
            receipt = root / "receipt.json"
            with self.assertRaises(SUBJECT.SelectionError):
                SUBJECT.finalize(type("Args", (), {"workspace": output, "export_manifest": manifest_path,
                    "presentation_evidence": evidence, "output": receipt, "github_output": None})())
            self.assertFalse(receipt.exists())

    def test_native_denial_and_stale_transport_cannot_publish_raw_identity(self):
        for state_code in ("OWNER_INPUT_DENIED", "INPUT_STALE"):
            with self.subTest(code=state_code), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                output, request, staging = self.prepare(root, self.selection())
                if state_code == "OWNER_INPUT_DENIED":
                    staging[SUBJECT.ROADMAP] = {"state": "available", "code": "NONE",
                        "source_as_of": "2026-12-10T05:37:36Z", "source": SUBJECT.source(self.selected(b"{}"))}
                    request[SUBJECT.ROADMAP] = {"path": "models/roadmap.json", "sha256": "a" * 64, "as_of": "2026-12-10T05:37:36Z"}
                else:
                    staging[SUBJECT.ROADMAP] = {"state": "stale", "code": "INPUT_STALE", "source_as_of": None, "source": None}
                (output / "selection-state.json").write_bytes(SUBJECT.encoded(staging))
                (output / "export-request.json").write_bytes(SUBJECT.encoded(request))
                native = {"state": "incompatible" if state_code == "OWNER_INPUT_DENIED" else "unavailable",
                    "schema": "egohygiene.observatory.organization-roadmap/v1", "contract_version": SUBJECT.VERSION,
                    "input_sha256": None, "presentation_sha256": None, "as_of": None,
                    "owner": {"repository": "egohygiene/observatory", "revision": None}}
                manifest = {"schema": "egohygiene.website.organization-intelligence-export/v2",
                    "visibility": "public", "publication": "review-only", "target": SUBJECT.TARGET,
                    "producer": {"repository": "egohygiene/egohygiene.io", "revision": "a" * 40},
                    "as_of": request["as_of"], "module_as_of": request["module_as_of"], "models": {key: {"state": "unavailable", "presentation_sha256": None} for key in SUBJECT.MODULES},
                    SUBJECT.ROADMAP: native}
                manifest_path = root / "manifest.json"
                manifest_path.write_bytes(SUBJECT.encoded(manifest))
                evidence_path = root / "evidence.json"
                evidence_path.write_bytes(SUBJECT.encoded({"export_manifest_sha256": SUBJECT.digest(manifest_path.read_bytes()),
                    "models": {key: {"presentation_state": "unavailable"} for key in SUBJECT.MODULES},
                    SUBJECT.ROADMAP: {"presentation_state": native["state"]}}))
                receipt_path = root / "receipt.json"
                SUBJECT.finalize(type("Args", (), {"workspace": output, "export_manifest": manifest_path,
                    "presentation_evidence": evidence_path, "output": receipt_path, "github_output": None})())
                receipt = json.loads(receipt_path.read_bytes())
                self.assertEqual(receipt["schema"], SUBJECT.RECEIPT_V2)
                selected = receipt[SUBJECT.ROADMAP]["selection"]
                self.assertEqual(selected["code"], state_code)
                self.assertIsNone(selected["source"])
                self.assertIsNone(selected["source_as_of"])
                self.assertIsNone(selected["presentation_sha256"])
                self.assertEqual(receipt[SUBJECT.ROADMAP]["model"], native)


if __name__ == "__main__":
    unittest.main()
