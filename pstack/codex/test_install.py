"""Offline regression checks. No Codex login or user configuration required."""
from pathlib import Path
import re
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
            content = book.read_text("utf8")
            self.assertNotIn("claude-opus-", content)
            self.assertNotIn("Pick each subagent's reasoning level", content)
            self.assertNotIn("from a vendor other than yours", content)
        bug = self.root / "skills/poteto-mode/playbooks/bug-fix.md"
        self.assertIn("pstack-developer", bug.read_text("utf8"))
        self.assertNotIn("Use any MCP tool", (bug.parent.parent / "SKILL.md").read_text("utf8"))
        self.assertTrue((self.root / "LICENSE").is_file())

    def test_adaptive_workflow(self):
        install.install(self.home)
        mode = self.root / "skills/poteto-mode"
        entry = (mode / "SKILL.md").read_text("utf8")
        links = re.findall(r"\]\(([^)]+\.md)\)", entry)
        self.assertEqual({(mode / link).resolve() for link in links},
                         {self.root.resolve() / "CODEX.md", *mode.resolve().glob("playbooks/*.md")})
        rules = (self.root / "CODEX.md").read_text("utf8")
        self.assertIn(rules.partition("\n")[2].strip(), entry)
        for name in re.findall(r"`([a-z]+(?:-[a-z]+)*)`", rules):
            target = (self.home / "agents" / (name + ".toml") if name.startswith("pstack-")
                      else self.root / "skills" / name / "SKILL.md")
            self.assertTrue(target.is_file(), name)
            if target.suffix == ".md":
                for old in ["generalPurpose", "another vendor's model", "Pick each subagent's",
                            "different models", 'environment: "cloud"', "reviewed by <model>"]:
                    self.assertNotIn(old, target.read_text("utf8"), name)
        self.assertNotIn("## Non-negotiables", entry)
        self.assertNotIn("## Autonomy", entry)
        self.assertIn('fork_turns="none"', rules)
        self.assertIn("mark acceptance incomplete", rules)
        self.assertNotIn("skip the plan", (mode / "playbooks/multi-phase-plan.md").read_text("utf8"))
        self.assertNotIn("Mandatory:", (mode / "playbooks/feature.md").read_text("utf8"))
        self.assertNotIn("control skill", (mode / "playbooks/bug-fix.md").read_text("utf8"))
        self.assertNotIn("hotfix", (mode / "playbooks/runtime-forensics.md").read_text("utf8"))

    def test_upstream_drift(self):
        source = install.SOURCE / "skills/poteto-mode"
        text = (source / "SKILL.md").read_text("utf8")
        for heading in ["## Autonomy", "## Principles", "## Playbooks"]:
            with self.subTest(heading=heading), self.assertRaises(ValueError):
                install.adapt("poteto-mode", text.replace(heading, "## New section"))
        changed = self.home / "feature.md"
        changed.write_text("### New feature workflow\n")
        with self.assertRaisesRegex(ValueError, "feature.md"):
            install.adapt_playbook(changed)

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
