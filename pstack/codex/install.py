"""Render the Codex edition without changing the Cursor or Claude Code source."""
import argparse
import hashlib
import os
from pathlib import Path
import re
import shutil
from contextlib import contextmanager
import tomllib
import uuid

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parent
POLICY = "policy:\n  allow_implicit_invocation: false\n"
NOTICE = ("**Codex** — Read [the routing rules](../../CODEX.md) before acting. "
          "Use them instead of Cursor-specific delegation, model, autonomy and publishing defaults. "
          "Only the lead delegates. A worker follows its bounded brief.\n\n")


def role_defaults():
    rows = []
    for path in sorted(HERE.glob("agents/pstack-*.toml")):
        role = tomllib.loads(path.read_text("utf8"))
        rows.append(f"| {role['name']} | {role['model']} | {role['model_reasoning_effort']} |")
    return (
        "Use these Codex roles by default for the relevant steps. No mode switch is needed. "
        "Choose only the roles the task calls for. Use their native names without model or "
        "effort overrides. These install-time defaults do not change the lead model. "
        "If the host cannot apply a role, disclose the fallback and any missing checks.\n\n"
        "| Role | Model | Effort |\n|---|---|---|\n" + "\n".join(rows) + "\n\n"
    )


def adapt(name, text):
    header, body = text.split("\n---\n", 1)
    if f"\nname: {name}\n" not in header or "\ndescription:" not in header:
        raise ValueError(f"Malformed skill {name}")
    if name == "poteto-mode":
        header = ("---\nname: poteto-mode\n"
                  "description: Use pstack for engineering work with role-based Codex "
                  "delegation, evidence-based debugging and independent verification.")
        before, sep, rest = body.partition("## Autonomy")
        _, end, after = rest.partition("## Writing the reply")
        if not (sep and end):
            raise ValueError("Review updated poteto-mode sections before installing")
        body = before + role_defaults() + end + after
        body = re.sub(r"^- Starting any agent.*$", "- Delegate by role per CODEX.md.", body, flags=re.M)
        body = body.replace("put this file's absolute path in every `poteto-agent` prompt",
                            "pass the appropriate skill path to each worker")
    if name == "setup-pstack":
        body = ("# Check Codex configuration\n\nRead the installed pstack-*.toml files in "
                "the Codex agents folder and report roles, models and reasoning efforts. "
                "Check availability separately. Do not change settings unless requested.\n")
    if name == "poteto-help":
        body = ("# pstack in Codex\n\nExplain explicit $poteto-mode and $technical-writing usage. "
                "Read ../../CODEX.md for actual roles and the relevant playbook for details. "
                "Use ../../docs/guide/ for examples, translating Cursor-only instructions.\n")
    if name in ("arena", "swarm"):
        body = re.sub(r"^3\. Pick the .*pstack-models.*$", "3. Select workers per CODEX.md.", body, flags=re.M)
        body = re.sub(r"^After all Phase B .*pstack-models.*$",
                      "After Phase B use a fresh pstack-reviewer and disclose single-model judging.", body, flags=re.M)
    return header + "\n---\n\n" + NOTICE + body.lstrip()


def render(folder):
    tree = folder / "skills/pstack"
    tree.mkdir(parents=True)
    for name in ("docs", "agents", "skills"):
        src = SOURCE / name
        if src.is_symlink() or any(p.is_symlink() for p in src.rglob("*")):
            raise ValueError(f"Unexpected symbolic link in {src}")
        shutil.copytree(src, tree / name, ignore=shutil.ignore_patterns("node_modules", "__pycache__", ".DS_Store"))
    for path in (HERE / "CODEX.md", SOURCE / "LICENSE", SOURCE / "README.md"):
        shutil.copy2(path, tree)
    for path in (tree / "skills").glob("*/SKILL.md"):
        content = adapt(path.parent.name, path.read_text("utf8"))
        path.write_text(content, encoding="utf8", newline="\n")
        policy = path.parent / "agents/openai.yaml"
        policy.parent.mkdir(exist_ok=True)
        with policy.open("x", encoding="utf8", newline="\n") as f:
            f.write(POLICY)
    for path in (tree / "skills/poteto-mode/playbooks").glob("*.md"):
        body = re.sub(r"a subagent using your configured [a-z-]+ model \(default `claude-[a-z0-9-]+`\)",
                      "the `pstack-developer` role", path.read_text("utf8"))
        body = body.replace("runs on `claude-opus-5-5-medium-fast`", "uses the host default")
        body = body.replace("per the Subagents section", "per CODEX.md")
        body = body.replace("Run **Opening a PR**.", "Run **Opening a PR** only if authorized.")
        path.write_text(body, encoding="utf8", newline="\n")
    (folder / "agents").mkdir()
    routing = (tree / "CODEX.md").read_text("utf8")
    for file in HERE.glob("agents/pstack-*.toml"):
        role = tomllib.loads(file.read_text("utf8"))
        if role["name"] != file.stem or file.stem not in routing or not role["developer_instructions"]:
            raise ValueError(file)
        shutil.copy2(file, folder / "agents")
    if len(list((folder / "agents").glob("*.toml"))) != 8:
        raise ValueError("Expected 8 roles")
    return [Path("skills/pstack"), *(p.relative_to(folder) for p in (folder / "agents").glob("*.toml"))]


def fingerprint(path):
    if path.is_file():
        return hashlib.sha256(path.read_bytes()).hexdigest()
    return {f.relative_to(path): fingerprint(f) for f in path.rglob("*") if f.is_file()}


@contextmanager
def staging(home):
    # On Windows a private TemporaryDirectory leaves moved files unreadable
    # to Codex sandbox workers. Inherit the Codex home ACL at creation.
    directory = home / ("pstack-stage-" + uuid.uuid4().hex)
    directory.mkdir()
    try:
        yield directory
    finally:
        if directory.resolve().parent == home:
            shutil.rmtree(directory)


def install(home, replace=False):
    home = home.expanduser().resolve()
    home.mkdir(parents=True, exist_ok=True)
    backup = home / "pstack-backups" / uuid.uuid4().hex
    with staging(home) as stage:
        paths = render(stage)
        pending = []
        for rel in paths:
            dest = home / rel
            if dest.resolve() != dest or dest.is_symlink() or not dest.resolve().is_relative_to(home):
                raise ValueError(f"Refusing redirected path {dest}")
            if dest.exists():
                if fingerprint(dest) == fingerprint(stage / rel):
                    continue
                if not replace:
                    raise FileExistsError(f"{dest} exists. Use --replace to back up and upgrade.")
            pending.append(rel)
        saved, installed = [], []
        try:
            for rel in pending:
                dest = home / rel
                dest.parent.mkdir(parents=True, exist_ok=True)
                if dest.exists():
                    old = backup / rel
                    old.parent.mkdir(parents=True, exist_ok=True)
                    if not old.resolve().is_relative_to(home):
                        raise ValueError(old)
                    dest.rename(old)
                    saved.append(rel)
                (stage / rel).rename(dest)
                installed.append(rel)
        except BaseException:
            for rel in reversed(installed):
                (home / rel).rename(stage / rel)
            for rel in reversed(saved):
                (backup / rel).rename(home / rel)
            raise
        if saved:
            print("Backup", backup)
        print("Updated", len(installed), "targets in", home)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--home", type=Path, default=os.getenv("CODEX_HOME") or Path.home() / ".codex")
    parser.add_argument("--replace", action="store_true")
    args = parser.parse_args()
    install(args.home, args.replace)
