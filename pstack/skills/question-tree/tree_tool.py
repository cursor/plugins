#!/usr/bin/env python3
"""Yes/No question tree for a data analysis. Prune questions whose answer changes nothing, check the shape, print the plan.

Tree file (JSON):

{
  "decision": "Roll the new onboarding out to everyone, or hold it",
  "nodes": [
    {"id": "logging", "kind": "validity", "question": "Is signup_completed logged on every platform?",
     "data": "events, count by platform and day", "no": "Fix logging first. No decision yet."},
    {"id": "lift", "kind": "decision", "parent": "logging", "when": "yes",
     "question": "Is 7-day retention at least 2 points higher in the new flow?",
     "data": "cohort table, 7-day retention by flow", "yes": "Roll out", "no": "Hold"}
  ]
}

kind is "validity" (is the measurement sound) or "decision". "yes" and "no" hold the action taken on that answer.
A branch may leave its action out when a child node hangs on it, meaning the child's "when" names that branch.
Validity nodes must sit above every decision node.

  tree_tool.py prune TREE   remove nodes whose two answers lead to the same action, in place
  tree_tool.py plan TREE    check the tree and print the analysis plan as Markdown
"""

import json
import os
import sys

KINDS = ("validity", "decision")
BRANCHES = ("yes", "no")


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def save(path, tree):
    tmp = f"{path}.tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(tree, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, path)


def same_action(a, b):
    norm = lambda s: " ".join(s.split()).casefold()
    return norm(a) == norm(b)


def children(nodes, node_id, branch):
    return [n for n in nodes if n.get("parent") == node_id and n.get("when") == branch]


def is_noop(nodes, node):
    if any(children(nodes, node["id"], b) for b in BRANCHES):
        return False
    yes, no = node.get("yes"), node.get("no")
    return isinstance(yes, str) and isinstance(no, str) and same_action(yes, no)


def problems(tree):
    found = []
    if not str(tree.get("decision", "")).strip():
        found.append('"decision" is empty. Ask what the analysis decides before building the tree.')
    nodes = tree.get("nodes", [])
    by_id = {}
    for n in nodes:
        nid = n.get("id")
        if not nid or nid in by_id:
            found.append(f"node {nid!r}: id is missing or repeated")
            continue
        by_id[nid] = n
    for n in by_id.values():
        nid = n["id"]
        for field in ("question", "data"):
            if not str(n.get(field, "")).strip():
                found.append(f"{nid}: {field} is empty")
        if n.get("kind") not in KINDS:
            found.append(f"{nid}: kind must be one of {', '.join(KINDS)}")
        parent = n.get("parent")
        if parent is not None:
            if parent not in by_id:
                found.append(f"{nid}: parent {parent!r} does not exist")
            if n.get("when") not in BRANCHES:
                found.append(f'{nid}: "when" must be "yes" or "no" under parent {parent!r}')
        elif "when" in n:
            found.append(f'{nid}: has "when" but no parent')
        for b in BRANCHES:
            if not str(n.get(b, "")).strip() and not children(nodes, nid, b):
                found.append(f"{nid}: the {b} branch has neither an action nor a child")
        if is_noop(nodes, n):
            found.append(f"{nid}: both answers lead to the same action. Run prune.")
    for n in by_id.values():
        seen, cur = set(), n
        while cur.get("parent") in by_id:
            if cur["id"] in seen:
                found.append(f"{n['id']}: parent chain loops")
                break
            seen.add(cur["id"])
            cur = by_id[cur["parent"]]
            if n.get("kind") == "validity" and cur.get("kind") == "decision":
                found.append(f"{n['id']}: validity node sits under decision node {cur['id']}. Move it above.")
                break
    return found


def prune(path):
    tree = load(path)
    cut = []
    while True:
        nodes = tree.get("nodes", [])
        noop = [n for n in nodes if is_noop(nodes, n)]
        if not noop:
            break
        cut += noop
        ids = {n["id"] for n in noop}
        tree["nodes"] = [n for n in nodes if n["id"] not in ids]
    save(path, tree)
    for n in cut:
        print(f"pruned {n['id']}: {n['question']} (both answers: {n['yes']})")
    print(f"{len(cut)} pruned, {len(tree['nodes'])} left")


def plan(path):
    tree = load(path)
    found = problems(tree)
    if found:
        for p in found:
            print(p, file=sys.stderr)
        sys.exit(1)
    nodes = tree["nodes"]
    order, queue = [], [n for n in nodes if n.get("parent") is None]
    while queue:
        n = queue.pop(0)
        order.append(n)
        queue += [c for b in BRANCHES for c in children(nodes, n["id"], b)]
    order = [n for n in order if n["kind"] == "validity"] + [n for n in order if n["kind"] == "decision"]
    number = {n["id"]: i for i, n in enumerate(order, 1)}

    out = ["# Analysis plan", "", f"**Decision:** {tree['decision']}", ""]
    for kind, title in (("validity", "Validity checks (answer these first)"), ("decision", "Decision questions")):
        out += [f"## {title}", ""]
        for n in (n for n in order if n["kind"] == kind):
            where = f" (after {number[n['parent']]} = {n['when']})" if n.get("parent") else ""
            out.append(f"{number[n['id']]}. **{n['question']}**{where} `{n['id']}`")
            out.append(f"   - Data: {n['data']}")
            for b in BRANCHES:
                steps = [str(n[b])] if str(n.get(b, "")).strip() else []
                steps += [f"go to {number[c['id']]}" for c in children(nodes, n["id"], b)]
                out.append(f"   - {b.capitalize()}: {'; '.join(steps)}")
        out.append("")
    out.append("Stop here. Show this plan to the user and wait for approval before you run any query.")
    print("\n".join(out))


def main(argv):
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    if len(argv) != 3 or argv[1] not in ("prune", "plan"):
        print(__doc__, file=sys.stderr)
        sys.exit(2)
    (prune if argv[1] == "prune" else plan)(argv[2])


if __name__ == "__main__":
    main(sys.argv)
