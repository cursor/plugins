"""Offline regression checks. No Codex login or user configuration required."""
from pathlib import Path
import tempfile
import tomllib
import unittest
from unittest.mock import patch

import install


class CodexAdapter(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.home = Path(temp.name)
        self.root = self.home / "skills/pstack"

    def test_render(self):
        install.install(self.home)
        skills = sorted(self.root.glob("skills/*/SKILL.md"))
        self.assertEqual(len(skills), 60)
        for entry in skills:
            body = entry.read_text("utf8")
            self.assertIn(install.NOTICE, body)
            self.assertNotIn("pstack-models.mdc", body)
            self.assertEqual((entry.parent / "agents/openai.yaml").read_text(), install.POLICY)
        books = list(self.root.glob("skills/poteto-mode/playbooks/*.md"))
        self.assertEqual(len(books), 22)
        for book in books:
            self.assertNotIn("claude-opus-", book.read_text("utf8"))
        bug = self.root / "skills/poteto-mode/playbooks/bug-fix.md"
        self.assertIn("pstack-developer", bug.read_text("utf8"))
        self.assertNotIn("Use any MCP tool", (bug.parent.parent / "SKILL.md").read_text("utf8"))
        self.assertTrue((self.root / "LICENSE").is_file())

    def test_roles(self):
        install.install(self.home)
        entry = (self.root / "skills/poteto-mode/SKILL.md").read_text("utf8")
        expected = {"architect": "max", "debugger": "max", "reviewer": "max",
                    "developer": "xhigh", "verifier": "xhigh", "sources": "xhigh",
                    "reader": "xhigh", "writer": "high"}
        for name, effort in expected.items():
            path = self.home / "agents" / f"pstack-{name}.toml"
            role = tomllib.loads(path.read_text("utf8"))
            self.assertEqual(role["model"], "gpt-6.3-astra")
            self.assertEqual(role["model_reasoning_effort"], effort)
            self.assertEqual(entry.count(f"| {role['name']} | {role['model']} | {effort} |"), 1)

    def test_upgrade(self):
        config = self.home / "config.toml"
        config.write_text("# user settings")
        install.install(self.home)
        install.install(self.home)
        self.assertFalse((self.home / "pstack-backups").exists())
        (self.root / "CODEX.md").write_text("local edit")
        with self.assertRaises(FileExistsError):
            install.install(self.home)
        install.install(self.home, replace=True)
        backups = list(self.home.glob("pstack-backups/*/skills/pstack/CODEX.md"))
        self.assertEqual([b.read_text() for b in backups], ["local edit"])
        self.assertEqual(config.read_text(), "# user settings")

    def test_rollback(self):
        self.root.mkdir(parents=True)
        (self.root / "old").write_text("original")
        rename = Path.rename

        def fail_once(src, dest):
            if dest.parent == self.home / "agents":
                raise OSError("simulated failure")
            return rename(src, dest)

        with patch.object(Path, "rename", fail_once), self.assertRaisesRegex(OSError, "simulated"):
            install.install(self.home, replace=True)
        self.assertEqual((self.root / "old").read_text(), "original")
        self.assertFalse((self.root / "CODEX.md").exists())


if __name__ == "__main__":
    unittest.main()
