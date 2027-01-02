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


def adaptive_entry(body):
    """Replace the Cursor dispatch layer while keeping upstream principles and writing guidance."""
    boundaries = ["## Non-negotiables", "## Principles", "## Autonomy",
                  "## Writing the reply", "## Playbooks"]
    offsets = []
    for heading in boundaries:
        anchors = list(re.finditer("^" + re.escape(heading) + "$", body, re.M))
        if len(anchors) != 1:
            raise ValueError(f"Review upstream poteto-mode section {heading}")
        offsets.append(anchors[0].start())
    if offsets != sorted(offsets):
        raise ValueError("Review upstream poteto-mode section order")
    _, principles, autonomy, writing, books = offsets
    rules = (HERE / "CODEX.md").read_text("utf8").partition("\n")[2].strip()
    return (
        "# Poteto mode\n\n"
        "Follow the requested format. For substantial work, tell the user the goal and first check. "
        "Use the applicable `playbooks/<name>.md` and sibling `../<name>/SKILL.md` guides. "
        "Use only the principles you need and connect decisions to observed results.\n\n"
        + rules + "\n\n"
        "## Codex agents\n\n" + role_defaults() + body[principles:autonomy] +
        body[writing:books] + "## Available playbooks\n\n"
    )


def replace_section(source, body, pattern, replacement):
    result, count = re.subn(pattern, replacement, body, flags=re.M | re.S)
    if count != 1:
        raise ValueError(f"Review updated {source} before installing")
    return result


def adapt(name, text):
    header, body = text.split("\n---\n", 1)
    if f"\nname: {name}\n" not in header or "\ndescription:" not in header:
        raise ValueError(f"Malformed skill {name}")
    if name == "poteto-mode":
        header = ("---\nname: poteto-mode\n"
                  "description: Adaptive pstack workflow for investigation, planning, "
                  "implementation, review and evidence-based acceptance in Codex.")
        body = adaptive_entry(body)
    if name == "setup-pstack":
        body = ("# Check Codex configuration\n\nRead the installed pstack-*.toml files in "
                "the Codex agents folder and report roles, models and reasoning efforts. "
                "Check availability separately. Do not change settings unless requested.\n")
    if name == "poteto-help":
        body = ("# pstack in Codex\n\nExplain how $poteto-mode adapts to intent, complexity "
                "and impact, including short but important tasks. Explain $technical-writing usage. "
                "Read ../../CODEX.md for actual roles and the relevant playbook for details. "
                "Use ../../docs/guide/ for examples, translating Cursor-only instructions.\n")
    if name in ("arena", "swarm"):
        body = re.sub(r"^3\. Pick the .*pstack-models.*$", "3. Select workers per CODEX.md.", body, flags=re.M)
        body = re.sub(r"^After all Phase B .*pstack-models.*$",
                      "After Phase B use a fresh pstack-reviewer and disclose single-model judging.", body, flags=re.M)
        body = body.replace("Spawn all N subagents in one message with `run_in_background: true`",
                            "Use independent native Codex roles for the candidates")
    if name == "swarm":
        body = replace_section(name, body, r"^Spawn all N workers.*?(?=^Every brief)",
                               "Use the selected native roles in parallel within host limits. "
                               "Stay in the authorized workspace.\n\n")
    if name == "how":
        body = replace_section(name, body, r"^Spawn one Task subagent[^\n]*",
                               "Explore read-only. For complex architecture questions give "
                               "`pstack-architect` the user's question and this read-only brief:")
    if name == "interrogate":
        body = replace_section(name, body, r"^Run Phase A steps[^\n]*",
                               "Give each fresh `pstack-reviewer` the scope, intent and the brief below. "
                               "Use read-only evidence unless isolated experiments are authorized.")
    if name == "blast-radius":
        body = replace_section(name, body, r"^6\. For a big or wide change[^\n]*",
                               "6. For broad impact, compare fresh assessments of different failure modes. "
                               "Disclose same-model review.")
    if name == "show-me-your-work":
        body = replace_section(name, body, r"^## Audit the log.*?(?=^## Reviewing the trail)",
                               "## Check the trail\n\nCompare each decision and evidence link with this run. "
                               "Append corrections. Do not read unrelated sessions. Give the scoped trail "
                               "to a fresh `pstack-reviewer` when independent review is needed. "
                               "Report evidence gaps and unresolved risks.\n\n")
    if name == "figure-it-out":
        body = replace_section(name, body, r"^- Decide what fans out\.[^\n]*",
                               "- Use native roles per CODEX.md. Parallelize only independent writes.")
    return header + "\n---\n\n" + NOTICE + body.lstrip()


def adapt_playbook(path):
    def section(pattern, replacement):
        return replace_section(path.name, body, pattern, replacement)

    body = re.sub(r"a subagent using your configured [a-z-]+ model \(default `claude-[a-z0-9-]+`\)",
                  "the `pstack-developer` role", path.read_text("utf8"))
    body = body.replace("runs on `claude-opus-5-5-medium-fast`", "uses the host default")
    body = body.replace("Pick each subagent's reasoning level for the job, per the Subagents section.",
                        "Use the role settings from CODEX.md.")
    body = body.replace("on different models per the **arena** skill's Phase B",
                        "in separate contexts per **arena** Phase B. Disclose same-model evaluation")
    body = body.replace("from a vendor other than yours, per the **arena** skill's Phase C",
                        "using a fresh `pstack-reviewer` context per **arena** Phase C")
    body = body.replace("Run **Opening a PR**.", "Run **Opening a PR** only if authorized.")
    if path.stem == "multi-phase-plan":
        return ("### Plan\n\nDeliver the requested plan even for one file. Keep it in chat unless "
                "a file is requested. Identify success criteria, dependencies, ordered steps, "
                "risks, rollback and checks with expected results. Mark what still needs evidence. "
                "Only include PRs or performance goals when applicable. Stop at the plan unless "
                "the user also requested execution.\n")
    if path.stem == "feature":
        body = body.replace("Delegate implementation.", "Delegate substantive implementation.")
        body = body.replace("2. `architect` for the shape.", "2. Use `architect` for structural decisions.")
        body = section(r"^3\. Write the throughput checkpoint.*?(?=^5\. Verify)",
                       "3. Split independent work only when useful. Identify shared state and dependencies.\n"
                       "4. Give `pstack-developer` the data shape, affected files and acceptance criteria. "
                       "Use `arena` only for real design tradeoffs. Only the lead delegates.\n")
        body = section(r"^6\. Rebase.*?(?=^7\.)", "6. Check each coherent change before the next.\n")
        body = section(r"^Code-coupled work.*", "Report changes, checks and open decisions.\n")
    if path.stem == "investigation":
        body = section(r"^2\. Throughput checkpoint.*",
                       "2. Give the evidence and limits of the answer. Keep the scope read-only.\n")
    if path.stem == "runtime-forensics":
        body = section(r"^\*\*You own the diagnosis.*?(?=^2\.)",
                       "Keep diagnosis read-only.\n\n1. Inspect authorized traces, profiles and logs.\n")
        body = section(r"^3\. Prove the mechanism[^\n]*",
                       "3. Compare observations with predictions. Report missing evidence. "
                       "Do not inject instrumentation or change a running process.")
    if path.stem == "bug-fix":
        body = body.replace("via the control skill (Non-negotiables)", "using available tools")
        body = body.replace("Drive a long or stubborn hunt with Cursor's `/loop` command. ", "")
        body = section(r"^3\. Plan the fix\..*?(?=^6\.)",
                       "3. Capture the failure before editing the implementation. Use `tdd` for a "
                       "regression test if practical.\n"
                       "4. Use `architect` for structural decisions. Give `pstack-developer` a scoped fix.\n"
                       "5. Repeat the original repro and check for regressions. Report inconclusive results.\n")
    if path.stem == "refactoring":
        body = section(r"^8\. Rebase[^\n]*", "8. Check each slice. Publish only when authorized.")
    if path.stem == "authoring-a-skill":
        body = section(r"^1\. Use the \*\*create-skill\*\*[^\n]*", "1. Use Codex's skill-creator.")
    return body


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
        if path.parent.name == "poteto-mode":
            books = sorted((path.parent / "playbooks").glob("*.md"))
            content += ", ".join(f"[`{p.stem}`](playbooks/{p.name})" for p in books) + ".\n"
        path.write_text(content, encoding="utf8", newline="\n")
        policy = path.parent / "agents/openai.yaml"
        policy.parent.mkdir(exist_ok=True)
        with policy.open("x", encoding="utf8", newline="\n") as f:
            f.write(POLICY)
    for path in (tree / "skills/poteto-mode/playbooks").glob("*.md"):
        path.write_text(adapt_playbook(path), encoding="utf8", newline="\n")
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
