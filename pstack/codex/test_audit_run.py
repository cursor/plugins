"""Offline CLI checks using only synthetic Codex records in a temporary home."""
from contextlib import closing
from copy import deepcopy
import json
import os
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from uuid import uuid4


SCRIPT = Path(__file__).with_name("audit_run.py")
PRIVATE = "private-message-must-not-appear"


def event(name, **fields):
    return {"type": "event_msg", "payload": dict(type=name, **fields)}


class AuditRun(unittest.TestCase):
    def fixture(self, *workers):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.home = Path(tmp.name)
        (self.home / "sessions").mkdir()
        (self.home / "agents").mkdir()
        self.parent = str(uuid4())
        self.logs = {}
        with closing(sqlite3.connect(self.home / "state_5.sqlite")) as db:
            db.executescript("""
                CREATE TABLE threads(id PRIMARY KEY, rollout_path, agent_role, model, reasoning_effort);
                CREATE TABLE thread_spawn_edges(parent_thread_id, child_thread_id);
            """)
            for role, effort in [(None, "medium"), *workers]:
                tid = str(uuid4()) if role else self.parent
                model = "gpt-6.3-astra" if role else "gpt-6.2-sol"
                path = self.home / "sessions" / f"rollout-{tid}.jsonl"
                db.execute("INSERT INTO threads VALUES (?,?,?,?,?)", (tid, str(path), role, model, effort))
                meta = dict(id=tid)
                if role:
                    meta.update(parent_thread_id=self.parent, agent_role=role)
                    db.execute("INSERT INTO thread_spawn_edges VALUES (?,?)", (self.parent, tid))
                    (self.home / "agents" / f"{role}.toml").write_text(
                        f'name="{role}"\nmodel="{model}"\nmodel_reasoning_effort="{effort}"\n', "utf8")
                    for kind in ("started", "completed"):
                        item = dict(type="SubAgentActivity", kind=kind, agent_thread_id=tid,
                                    id=("call-" if kind == "started" else "subagent-completed-turn-") + tid,
                                    model=model, reasoning_effort=effort)
                        self.logs[None].insert(-1, event("item_completed", thread_id=self.parent,
                                                        turn_id="turn-" + self.parent, item=item))
                turn = dict(turn_id="turn-" + tid, root_turn_id="turn-" + self.parent)
                self.logs[role] = [
                    dict(type="session_meta", payload=meta),
                    event("task_started", **turn),
                    dict(type="turn_context", payload=dict(model=model, effort=effort, **turn)),
                    event("thread_settings_applied", thread_id=tid,
                          thread_settings=dict(model=model, reasoning_effort=effort)),
                    dict(type="token_usage_record", payload=dict(thread_id=tid, model=model, **turn,
                         response_id="response-" + tid, usage=dict(output_tokens=5))),
                    event("task_complete", last_agent_message=PRIVATE, **turn),
                ]
            db.commit()

    def check_cli(self, code, *args):
        for rows in self.logs.values():
            tid = rows[0]["payload"]["id"]
            path = self.home / "sessions" / f"rollout-{tid}.jsonl"
            path.write_text("\n".join(map(json.dumps, rows)), "utf8")

        def snapshot():
            return {p: p.read_bytes() for p in self.home.rglob("*") if p.is_file()}

        before = snapshot()
        run = subprocess.run([sys.executable, "-B", str(SCRIPT), self.parent, *args],
                             env=dict(os.environ, CODEX_HOME=str(self.home)), capture_output=True, text=True)
        self.assertEqual(snapshot(), before)
        self.assertNotIn(PRIVATE, run.stdout + run.stderr)
        self.assertEqual(run.returncode, code, run.stdout + run.stderr)
        result = json.loads(run.stderr if code else run.stdout)
        self.assertEqual(result["status"], ("PASS", "FAIL", "INCONCLUSIVE")[code])
        return result

    def test_required_roles_and_user_selected_lead(self):
        self.fixture(("pstack-reviewer", "max"), ("pstack-verifier", "xhigh"))
        result = self.check_cli(0, "--require", "reviewer", "verifier")
        self.assertEqual(result["parent"]["model"], "gpt-6.2-sol")
        self.assertCountEqual([(c["role"], c["effort"]) for c in result["children"]],
                              [("pstack-reviewer", "max"), ("pstack-verifier", "xhigh")])
        self.check_cli(1, "--solo")
        self.check_cli(1, "--require", "reviewer", "reader")

    def test_solo_needs_a_completed_lead(self):
        self.fixture()
        self.assertEqual(self.check_cli(0, "--solo")["children"], [])
        self.check_cli(0)
        self.logs[None].pop()
        self.check_cli(1, "--solo")

    def repeat_turn(self, role):
        rows = self.logs[role]
        for row in deepcopy(rows[1:]):
            data = row["payload"]
            if "item" in data:
                continue
            if "turn_id" in data:
                data["turn_id"] = "second-turn"
                if role is None:
                    data["root_turn_id"] = "second-turn"
            if "response_id" in data:
                data["response_id"] = "second-response"
            rows.append(row)

    def test_prior_review_cannot_cover_a_new_request(self):
        self.fixture(("pstack-reviewer", "max"))
        self.repeat_turn(None)
        self.check_cli(2, "--require", "reviewer")

    def test_reader_followup_needs_a_prior_run_and_fresh_evidence(self):
        self.fixture(("pstack-reader", "xhigh"))
        lead = self.logs[None]
        followup, done = deepcopy([r for r in lead if "item" in r["payload"]])
        request = followup["payload"]["item"]
        request.update(kind="interacted", id="read-again", model=None, reasoning_effort=None)
        done["payload"]["item"]["id"] = "subagent-completed-second-turn"
        lead[-1:-1] = [followup, done]
        self.check_cli(1)
        self.repeat_turn("pstack-reader")
        self.assertEqual(self.check_cli(0, "--require", "reader")["children"][0]["turns"], 2)
        request["reasoning_effort"] = "low"
        self.check_cli(1)
        request["reasoning_effort"] = None
        lead.remove(followup)
        lead.insert(next(i for i, row in enumerate(lead) if "item" in row["payload"]), followup)
        self.check_cli(1)

    def test_each_worker_invocation_needs_its_own_turn(self):
        self.fixture(("pstack-reviewer", "max"))
        lead = self.logs[None]
        again = deepcopy([r for r in lead if "item" in r["payload"]])
        again[0]["payload"]["item"]["id"] = "second-call"
        again[1]["payload"]["item"]["id"] = "subagent-completed-second-turn"
        lead[-1:-1] = again
        self.check_cli(1)
        self.repeat_turn("pstack-reviewer")
        self.assertEqual(self.check_cli(0)["children"][0]["turns"], 2)
        lead.remove(again[0])
        lead.remove(again[1])
        self.check_cli(1)

    def test_activity_must_identify_the_parent_and_worker_turns(self):
        for kind, field in [("started", "turn_id"), ("completed", "turn_id"), ("completed", "id")]:
            with self.subTest(kind=kind, field=field):
                self.fixture(("pstack-reviewer", "max"))
                data = next(r["payload"] for r in self.logs[None]
                            if r["payload"].get("item", {}).get("kind") == kind)
                target = data if field == "turn_id" else data["item"]
                target[field] = "subagent-completed-wrong-turn"
                self.check_cli(1)
        self.fixture(("pstack-reviewer", "max"))
        for row in self.logs["pstack-reviewer"]:
            if "root_turn_id" in row["payload"]:
                row["payload"]["root_turn_id"] = "a-different-request"
        self.check_cli(1)

    def test_reject_runtime_drift_and_missing_usage(self):
        self.fixture(("pstack-reviewer", "max"))
        rows = self.logs["pstack-reviewer"]
        context = next(r["payload"] for r in rows if r["type"] == "turn_context")
        usage = next(r for r in rows if r["type"] == "token_usage_record")
        context["effort"] = "low"
        self.check_cli(1)
        context["effort"] = "max"
        usage["payload"]["model"] = "gpt-6.2-sol"
        self.check_cli(1)
        rows.remove(usage)
        self.check_cli(1)

    def test_missing_worker_log_is_inconclusive(self):
        self.fixture(("pstack-reviewer", "max"))
        del self.logs["pstack-reviewer"]
        self.check_cli(2)

    def test_reject_changed_role_configuration(self):
        self.fixture(("pstack-reviewer", "max"))
        role = self.home / "agents/pstack-reviewer.toml"
        role.write_text(role.read_text("utf8").replace('"max"', '"high"'), "utf8")
        self.check_cli(1)

    def test_only_independent_roles_must_start_fresh(self):
        for role, effort, code in [("pstack-writer", "high", 0), ("pstack-reviewer", "max", 1)]:
            with self.subTest(role=role):
                self.fixture((role, effort))
                rows = self.logs[role]
                rows[0]["payload"].update(forked_from_id=self.parent, subagent_history_start_ordinal=3)
                rows[1:1] = [self.logs[None][0], event("turn_aborted")]
                self.check_cli(code)


if __name__ == "__main__":
    unittest.main()
