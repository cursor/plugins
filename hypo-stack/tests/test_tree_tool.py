"""Behavior tests for tree_tool.py, run through its command line.

Run: python -m unittest discover -s hypo-stack/tests
"""
import json
import pathlib
import subprocess
import sys
import tempfile
import unittest

TOOL = pathlib.Path(__file__).resolve().parents[1] / "skills" / "hypo-mode" / "scripts" / "tree_tool.py"


def node(nid, kind="hypothesis", **kw):
    return {"id": nid, "kind": kind, "question": f"{nid}?", "data": "d", **kw}


class TreeTool(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.path = pathlib.Path(self.dir.name) / "tree.json"

    def tearDown(self):
        self.dir.cleanup()

    def write(self, *nodes):
        self.path.write_text(json.dumps({"decision": "A or B", "nodes": list(nodes)}), encoding="utf-8")

    def run_tool(self, command, *args):
        return subprocess.run([sys.executable, str(TOOL), command, str(self.path), *args],
                              capture_output=True, text=True, encoding="utf-8")

    def ok(self, *args):
        r = self.run_tool(*args)
        self.assertEqual(r.returncode, 0, r.stderr)
        return r.stdout

    def status(self, nid):
        tree = json.loads(self.path.read_text(encoding="utf-8"))
        return next(n for n in tree["nodes"] if n["id"] == nid).get("status", "open")

    def next_ids(self):
        out = self.ok("show")
        section = out.split("## Next", 1)[1].split("##", 1)[0]
        return [line.split("`")[1] for line in section.splitlines() if line.startswith("- `")]

    # A validity node with "gate": false lets its children go on after either answer.

    def test_non_gating_validity_opens_child_after_no(self):
        self.write(node("v", "validity", gate=False, yes="use all", no="keep and note"),
                   node("h", parent="v", yes="A", no="B"))
        self.ok("answer", "v", "no", "two stations short, both parks")
        self.assertEqual(self.next_ids(), ["h"])
        self.ok("answer", "h", "yes", "evidence")
        self.assertIn("keep and note", self.ok("report"))

    def test_non_gating_validity_opens_child_after_yes(self):
        self.write(node("v", "validity", gate=False, yes="use all", no="keep and note"),
                   node("h", parent="v", yes="A", no="B"))
        self.ok("answer", "v", "yes", "all fine")
        self.assertEqual(self.next_ids(), ["h"])

    def test_gating_validity_still_stops_child_on_untaken_branch(self):
        self.write(node("v", "validity", no="stop"), node("h", parent="v", when="yes", yes="A", no="B"))
        self.ok("answer", "v", "no", "data broken")
        self.assertEqual(self.next_ids(), [])
        self.assertIn("[-] `h`", self.ok("show"))

    def test_child_of_non_gating_node_may_not_name_a_branch(self):
        self.write(node("v", "validity", gate=False, yes="a", no="b"),
                   node("h", parent="v", when="yes", yes="A", no="B"))
        r = self.run_tool("show")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("h:", r.stderr)

    def test_non_gating_node_needs_both_actions(self):
        self.write(node("v", "validity", gate=False, yes="a"), node("h", parent="v", yes="A", no="B"))
        r = self.run_tool("show")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("v: the no branch", r.stderr)

    def test_only_validity_nodes_may_be_non_gating(self):
        self.write(node("h", gate=False, yes="A", no="B"))
        r = self.run_tool("show")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("h:", r.stderr)

    # park holds a branch without claiming it cannot change the decision; resume reopens it.

    def test_park_holds_the_subtree_and_reports_it_apart_from_cuts(self):
        self.write(node("v", "validity", no="stop"), node("h", parent="v", when="yes", yes="A", no="B"),
                   node("w", "validity", yes="go", no="stop"))
        self.ok("park", "v", "later, if visitors grow")
        self.assertEqual(self.status("v"), "parked")
        self.assertEqual(self.next_ids(), ["w"])
        shown = self.ok("show")
        self.assertIn("[p] `v`", shown)
        self.assertIn("[-] `h`", shown)
        report = self.ok("report")
        self.assertIn("## Parked", report)
        parked = report.split("## Parked", 1)[1].split("##", 1)[0]
        self.assertIn("later, if visitors grow", parked)
        self.assertNotIn("## Hypotheses cut", report)

    def test_answering_a_parked_node_fails_until_resumed(self):
        self.write(node("v", "validity", yes="go", no="stop"))
        self.ok("park", "v", "later")
        r = self.run_tool("answer", "v", "yes", "e")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("resume", r.stderr)
        self.ok("resume", "v")
        self.assertEqual(self.status("v"), "open")
        self.ok("answer", "v", "yes", "e")
        self.assertEqual(self.status("v"), "yes")

    def test_resume_reopens_a_cut_node(self):
        self.write(node("h", yes="A", no="B"))
        self.ok("cut", "h", "no longer needed")
        self.ok("resume", "h")
        self.assertEqual(self.next_ids(), ["h"])

    def test_resume_refuses_an_open_or_answered_node(self):
        self.write(node("h", yes="A", no="B"))
        self.assertNotEqual(self.run_tool("resume", "h").returncode, 0)
        self.ok("answer", "h", "no", "e")
        self.assertNotEqual(self.run_tool("resume", "h").returncode, 0)

    def test_history_records_park_and_resume(self):
        self.write(node("h", yes="A", no="B"))
        self.ok("park", "h", "later")
        self.ok("resume", "h")
        ops = [e["op"] for e in json.loads(self.path.read_text(encoding="utf-8"))["history"]]
        self.assertEqual(ops[-2:], ["parked", "resumed"])


if __name__ == "__main__":
    unittest.main()
