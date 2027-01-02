#!/usr/bin/env python3
"""Hypothesis tree for exploratory data analysis. Each node is a Yes/No question. Answer nodes with evidence, cut the
ones whose answer would not change what you do, and let the tree tell you what to check next.

Tree file (JSON):

{
  "decision": "Roll the new onboarding out to everyone, or hold it",
  "nodes": [
    {"id": "logging", "kind": "validity", "question": "Is signup_completed logged on every platform?",
     "data": "events, count by platform and day", "no": "Fix logging first. No decision yet."},
    {"id": "lift", "kind": "hypothesis", "parent": "logging", "when": "yes",
     "question": "Is 7-day retention at least 2 points higher in the new flow?",
     "data": "cohort table, 7-day retention by flow", "yes": "Roll out", "no": "Hold"}
  ]
}

kind is "validity" (can the measurement be trusted) or "hypothesis". "yes" and "no" hold the action taken on that
answer. A branch may leave its action out when a child node hangs on it, meaning the child's "when" names that branch.

A validity node whose answer only changes how you measure, not whether you go on, takes "gate": false. Its children
leave out "when" and open after either answer, and it needs both actions, which record what the answer changed:

    {"id": "coverage", "kind": "validity", "gate": false, "question": "Does every area have its roads mapped?",
     "data": "road length per area", "yes": "Use every area", "no": "Keep short areas, note why in the report"},
    {"id": "types", "kind": "hypothesis", "parent": "coverage", "question": "...", "data": "...", "yes": "...", "no": "..."}

The tool adds "status" (open, yes, no, cut, or parked) with "evidence" or "reason", and appends every change to
"history": answers, cuts, parks, resumes, and the nodes you added, reworded, or removed in the JSON since its last
write. Cut means the answer would not change what you do. Parked means the user put the branch on hold. Both stop the
nodes below them. Everything else is derived: a node under the branch its parent did not take is not reached, and the
open nodes whose parents are answered are next.

  tree_tool.py prune TREE                       cut open nodes whose two answers lead to the same action
  tree_tool.py cut TREE ID REASON               cut a node by judgment, with the reason
  tree_tool.py park TREE ID REASON              put an open node and the nodes below it on hold, with the reason
  tree_tool.py resume TREE ID                   reopen a parked or cut node
  tree_tool.py answer TREE ID yes|no EVIDENCE   record an answer and the evidence for it
  tree_tool.py show TREE                        check the tree and print it, with what to check next
  tree_tool.py report TREE                      print the facts of the results report: conclusion, evidence, cuts
"""

import json
import os
import sys
from datetime import datetime

KINDS = ("validity", "hypothesis")
BRANCHES = ("yes", "no")
CLOSED = ("cut", "parked")
MARKS = {"open": "[ ]", "yes": "[Y]", "no": "[N]", "cut": "[x]", "parked": "[p]"}
NOOP = "both answers lead to the same action"


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def now():
    return datetime.now().astimezone().isoformat(timespec="seconds")


def reconcile(tree):
    """Append added, reworded, and removed entries for node edits made in the JSON since the last write."""
    history = tree.setdefault("history", [])
    last = {}
    for e in history:
        if e["op"] in ("added", "reworded"):
            last[e["id"]] = e["question"]
        elif e["op"] == "removed":
            last.pop(e["id"], None)
    at = now()
    for n in tree.get("nodes", []):
        if n.get("id") not in last:
            history.append({"at": at, "id": n.get("id"), "op": "added", "question": n.get("question", "")})
        elif last[n["id"]] != n.get("question", ""):
            history.append({"at": at, "id": n["id"], "op": "reworded", "from": last[n["id"]], "question": n.get("question", "")})
    ids = {n.get("id") for n in tree.get("nodes", [])}
    history += [{"at": at, "id": nid, "op": "removed", "question": q} for nid, q in last.items() if nid not in ids]


def save(path, tree, events=()):
    reconcile(tree)
    tree["history"] += [{"at": now(), **e} for e in events]
    tmp = f"{path}.tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(tree, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, path)


def status(n):
    return n.get("status", "open")


def gates(n):
    """True unless the node is a validity node marked "gate": false."""
    return n.get("gate", True) is not False


def opens(parent, child):
    """True when the parent's answer lets the child go on."""
    if status(parent) not in BRANCHES:
        return False
    return status(parent) == child.get("when") if gates(parent) else True


def has_action(n, branch):
    return bool(str(n.get(branch, "")).strip())


def children(nodes, n, branch=None):
    return [c for c in nodes if c.get("parent") == n["id"] and branch in (None, c.get("when"))]


def is_noop(nodes, n):
    if children(nodes, n) or not all(has_action(n, b) for b in BRANCHES):
        return False
    norm = lambda s: " ".join(str(s).split()).casefold()
    return norm(n["yes"]) == norm(n["no"])


def reached(by_id, n):
    """False when n is cut or parked, or sits below one, or below the branch an answered ancestor did not take."""
    if status(n) in CLOSED:
        return False
    seen = set()
    while n.get("parent") in by_id and n["id"] not in seen:
        seen.add(n["id"])
        parent = by_id[n["parent"]]
        if status(parent) in CLOSED or (status(parent) in BRANCHES and not opens(parent, n)):
            return False
        n = parent
    return True


def frontier(nodes):
    by_id = {n["id"]: n for n in nodes}
    ready = [
        n for n in nodes
        if status(n) == "open" and reached(by_id, n)
        and (n.get("parent") is None or opens(by_id[n["parent"]], n))
    ]
    return sorted(ready, key=lambda n: n["kind"] != "validity")


def settled(nodes):
    by_id = {n["id"]: n for n in nodes}
    return [
        (n, n[status(n)]) for n in nodes
        if status(n) in BRANCHES and reached(by_id, n) and not children(nodes, n, status(n)) and has_action(n, status(n))
    ]


def problems(tree):
    found = []
    if not str(tree.get("decision", "")).strip():
        found.append('"decision" is empty. Ask what the analysis decides before building the tree.')
    nodes = tree.get("nodes", [])
    by_id = {}
    for n in nodes:
        if not n.get("id") or n["id"] in by_id:
            found.append(f"node {n.get('id')!r}: id is missing or repeated")
        else:
            by_id[n["id"]] = n
    for n in by_id.values():
        nid = n["id"]
        for field in ("question", "data"):
            if not str(n.get(field, "")).strip():
                found.append(f"{nid}: {field} is empty")
        if n.get("kind") not in KINDS:
            found.append(f"{nid}: kind must be one of {', '.join(KINDS)}")
        if status(n) not in MARKS:
            found.append(f"{nid}: status must be one of {', '.join(MARKS)}")
        if "gate" in n and (n["gate"] is not False or n.get("kind") != "validity"):
            found.append(f'{nid}: "gate" can only be false, and only on a validity node')
        parent = n.get("parent")
        if parent is not None:
            if parent not in by_id:
                found.append(f"{nid}: parent {parent!r} does not exist")
            elif not gates(by_id[parent]):
                if "when" in n:
                    found.append(f'{nid}: parent {parent!r} has "gate": false, so leave out "when"')
            elif n.get("when") not in BRANCHES:
                found.append(f'{nid}: "when" must be "yes" or "no" under parent {parent!r}')
        elif "when" in n:
            found.append(f'{nid}: has "when" but no parent')
        for b in BRANCHES:
            if not has_action(n, b) and not children(nodes, n, b):
                found.append(f"{nid}: the {b} branch has neither an action nor a child")
        if status(n) == "open" and is_noop(nodes, n):
            found.append(f"{nid}: {NOOP}. Run prune.")
        seen, cur = set(), n
        while cur.get("parent") in by_id:
            if cur["id"] in seen:
                found.append(f"{nid}: parent chain loops")
                break
            seen.add(cur["id"])
            cur = by_id[cur["parent"]]
    return found


def fail(messages):
    for m in messages:
        print(m, file=sys.stderr)
    sys.exit(1)


def node(tree, nid):
    match = [n for n in tree.get("nodes", []) if n.get("id") == nid]
    if not match:
        fail([f"no node {nid!r}"])
    return match[0]


def prune(path):
    tree = load(path)
    nodes = tree.get("nodes", [])
    cut = [n for n in nodes if status(n) == "open" and is_noop(nodes, n)]
    for n in cut:
        n["status"], n["reason"] = "cut", NOOP
        print(f"cut {n['id']}: {n['question']} (both answers: {n['yes']})")
    save(path, tree, [{"id": n["id"], "op": "cut", "reason": NOOP} for n in cut])
    print(f"{len(cut)} cut, {sum(status(n) == 'open' for n in nodes)} open")


def cut(path, nid, reason):
    tree = load(path)
    n = node(tree, nid)
    n["status"], n["reason"] = "cut", reason
    n.pop("evidence", None)
    save(path, tree, [{"id": nid, "op": "cut", "reason": reason}])
    print(f"cut {nid}: {reason}")


def park(path, nid, reason):
    tree = load(path)
    n = node(tree, nid)
    if status(n) != "open":
        fail([f"{nid} is {status(n)}. Only an open node can be parked."])
    n["status"], n["reason"] = "parked", reason
    save(path, tree, [{"id": nid, "op": "parked", "reason": reason}])
    print(f"parked {nid}: {reason}")


def resume(path, nid):
    tree = load(path)
    n = node(tree, nid)
    if status(n) not in CLOSED:
        fail([f"{nid} is {status(n)}. Only a parked or cut node can be resumed."])
    was = status(n)
    n["status"] = "open"
    n.pop("reason", None)
    save(path, tree, [{"id": nid, "op": "resumed", "from": was}])
    print(f"resumed {nid} (was {was})")


def answer(path, nid, value, evidence):
    if value not in BRANCHES or not evidence.strip():
        fail(["answer takes yes or no, then the evidence"])
    tree = load(path)
    found = problems(tree)
    if found:
        fail(found)
    nodes, n = tree["nodes"], node(tree, nid)
    if status(n) in CLOSED:
        fail([f"{nid} is {status(n)} ({n.get('reason')}). Run resume to reopen it before you answer it."])
    if status(n) == "open":
        ready = frontier(nodes)
        if n not in ready:
            fail([f"{nid} is not next. Answer its parent first, or it sits under a cut or an untaken branch."])
        validity = [r["id"] for r in ready if r["kind"] == "validity"]
        if n["kind"] == "hypothesis" and validity:
            fail([f"answer the open validity nodes first: {', '.join(validity)}"])
    was = status(n)
    n["status"], n["evidence"] = value, evidence
    save(path, tree, [{"id": nid, "op": "answered", "from": was, "to": value, "evidence": evidence}])
    print(f"{nid} = {value}" + (f" (was {was})" if was in BRANCHES and was != value else ""))


def show(path):
    tree = load(path)
    found = problems(tree)
    if found:
        fail(found)
    nodes = tree["nodes"]
    by_id = {n["id"]: n for n in nodes}
    out = ["# Hypothesis tree", "", f"**Decision:** {tree['decision']}", ""]

    def walk(n, depth):
        mark = MARKS[status(n)]
        if status(n) == "open" and not reached(by_id, n):
            mark = "[-]"
        pad = "  " * depth
        when = f"{n.get('when', 'either')} → " if n.get("parent") else ""
        out.append(f"{pad}- {when}{mark} `{n['id']}` ({n['kind']}) {n['question']}")
        if status(n) in BRANCHES:
            out.append(f"{pad}  - evidence: {n['evidence']}")
        if status(n) in CLOSED:
            out.append(f"{pad}  - {status(n)}: {n.get('reason', '')}")
        for b in BRANCHES:
            if has_action(n, b):
                out.append(f"{pad}  - if {b}: {n[b]}")
            for c in children(nodes, n, b):
                walk(c, depth + 1)
        if not gates(n):
            for c in children(nodes, n):
                walk(c, depth + 1)

    for root in (n for n in nodes if n.get("parent") is None):
        walk(root, 0)
    ready, done = frontier(nodes), settled(nodes)
    out += ["", "`[ ]` open, `[Y]` `[N]` answered, `[x]` cut, `[p]` parked, `[-]` not reached", "", "## Next", ""]
    out += [f"- `{n['id']}` ({n['kind']}) {n['question']} (data: {n['data']})" for n in ready] or ["- nothing open"]
    if done:
        out += ["", "## Settled", ""]
        out += [f"- `{n['id']}` = {status(n)}: {action}" for n, action in done]
    out.append("")
    if not any(status(n) in BRANCHES for n in nodes):
        out.append("Nothing is answered yet. Stop here, show this tree to the user, and wait for approval before you run any query.")
    elif not ready:
        out.append("Nothing is open on a reached branch. Report the settled actions.")
    print("\n".join(out))


def report(path):
    tree = load(path)
    found = problems(tree)
    if found:
        fail(found)
    nodes = tree["nodes"]
    by_id = {n["id"]: n for n in nodes}
    order = []

    def walk(n):
        order.append(n)
        for c in children(nodes, n):
            walk(c)

    for root in (n for n in nodes if n.get("parent") is None):
        walk(root)
    done, ready = settled(nodes), frontier(nodes)
    out = ["# Analysis report", "", f"**Decision:** {tree['decision']}", "", "## Conclusion", ""]
    out += [f"- {action} (`{n['id']}` = {status(n)})" for n, action in done] or ["- Not settled."]
    if ready:
        out.append("- Still open: " + ", ".join(f"`{n['id']}`" for n in ready))
    out += ["", "## Evidence", ""]
    out += [f"- `{n['id']}` {n['question']} **{status(n)}**. {n['evidence']}" for n in order if status(n) in BRANCHES] or ["- Nothing answered."]
    for st, title in (("cut", "Hypotheses cut"), ("parked", "Parked")):
        held = [n for n in order if status(n) == st]
        if held:
            out += ["", f"## {title}", ""]
            out += [f"- `{n['id']}` {n['question']} {n.get('reason', '')}" for n in held]
    unreached = [n for n in order if status(n) == "open" and not reached(by_id, n)]
    if unreached:
        out += ["", "## Not examined (ruled out by an earlier answer)", ""]
        out += [f"- `{n['id']}` {n['question']}" for n in unreached]
    if tree.get("history"):
        line = {
            "added": lambda e: f"added: {e['question']}",
            "reworded": lambda e: f"reworded: {e['from']} → {e['question']}",
            "removed": lambda e: f"removed: {e['question']}",
            "answered": lambda e: f"answered {e['to']}" + (f" (was {e['from']})" if e["from"] in BRANCHES else "") + f". {e['evidence']}",
            "cut": lambda e: f"cut: {e['reason']}",
            "parked": lambda e: f"parked: {e['reason']}",
            "resumed": lambda e: f"resumed (was {e['from']})",
        }
        out += ["", "## How the hypotheses changed", ""]
        out += [f"- {e['at']} `{e['id']}` {line[e['op']](e)}" for e in tree["history"]]
    print("\n".join(out))


def main(argv):
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    cmd, args = (argv[1], argv[2:]) if len(argv) > 1 else (None, [])
    commands = {"prune": (prune, 1), "cut": (cut, 3), "park": (park, 3), "resume": (resume, 2), "answer": (answer, 4), "show": (show, 1), "report": (report, 1)}
    if cmd not in commands or len(args) != commands[cmd][1]:
        print(__doc__, file=sys.stderr)
        sys.exit(2)
    commands[cmd][0](*args)


if __name__ == "__main__":
    main(sys.argv)
