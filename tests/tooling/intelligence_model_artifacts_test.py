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


if __name__ == "__main__":
    unittest.main()
