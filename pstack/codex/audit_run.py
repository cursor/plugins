"""Read-only post-run audit for a persisted Codex session with one lead turn (Python 3.11+).

The user selects the lead model. Check its recorded settings and usage, then
check every direct worker against the installed TOML and the Astra profile.
This is evidence, not enforcement. Separate histories cannot prove impartiality,
and the configured effort is not a measurement of reasoning quality.
"""
import argparse
from contextlib import closing
import json
import os
from pathlib import Path
import re
import sqlite3
import sys
import tomllib
from uuid import UUID


MODEL = "gpt-6.3-astra"
EFFORT = dict(architect="max", debugger="max", reviewer="max", developer="xhigh",
              sources="xhigh", reader="xhigh", verifier="xhigh", writer="high")
INDEPENDENT = {"pstack-reviewer", "pstack-verifier", "pstack-reader"}


class Mismatch(Exception):
    pass


class Inconclusive(Exception):
    pass


def check(ok, reason):
    if not ok:
        raise Mismatch(reason)


def profile(home, role):
    name = role.removeprefix("pstack-")
    check(name in EFFORT and role == "pstack-" + name, "unknown or generic worker")
    with (home / "agents" / (role + ".toml")).open("rb") as stream:
        cfg = tomllib.load(stream)
    expected = MODEL, EFFORT[name]
    check(cfg["name"] == role and (cfg["model"], cfg["model_reasoning_effort"]) == expected,
          role + " TOML differs from the Astra profile")
    return expected


def records(home, filename, thread, parent, role):
    path = Path(filename).resolve()
    check(path.name.endswith(thread + ".jsonl") and
          any(path.is_relative_to((home / folder).resolve())
              for folder in ("sessions", "archived_sessions")), "unrecognized rollout path")
    with path.open(encoding="utf8") as stream:
        first = json.loads(next(stream))
        meta = first["payload"]
        check(first["type"] == "session_meta" and meta["id"] == thread
              and meta.get("parent_thread_id") == parent and meta.get("agent_role") == role,
              "thread identity mismatch")
        # Forked rollouts embed the lead's history, including a synthetic abort.
        start = meta.get("subagent_history_start_ordinal", 1)
        fork = meta.get("forked_from_id")
        if fork or start != 1:
            check(role not in INDEPENDENT, "independent role inherited history")
            check(parent and fork == parent and start > 1, "unverified history boundary")
        for index, line in enumerate(stream, 1):
            if index >= start:
                row = json.loads(line)
                yield row["type"], row["payload"]


def inspect_thread(rows, thread, expected, roots, responses):
    model, effort = expected
    started, contexts, usage, done = {}, set(), set(), set()
    workers, pending = {}, {}
    applied = False
    count = 0
    for kind, data in rows:
        event = data.get("type")
        if kind == "event_msg" and event == "thread_settings_applied":
            settings = data["thread_settings"]
            check(data["thread_id"] == thread
                  and (settings["model"], settings["reasoning_effort"]) == expected,
                  "conflicting thread settings")
            applied = True
        elif kind == "response_item" and event == "configuration_update":
            check(data.get("model", model) == model
                  and ("reasoning" not in data or data["reasoning"]["effort"] == effort),
                  "conflicting configuration update")
        elif kind == "event_msg" and event == "item_completed":
            item = data["item"]
            if item["type"] == "SubAgentActivity":
                child = item["agent_thread_id"]
                turn = data["turn_id"]
                check(roots is None and data["thread_id"] == thread, "unexpected nested worker")
                check(turn in started and turn not in done, "worker activity outside its lead turn")
                if item["kind"] == "started":
                    params = item["model"], item["reasoning_effort"]
                    assigned, _ = workers.setdefault(child, (params, []))
                    check(child not in pending and assigned == params,
                          "duplicate or conflicting worker activity")
                    pending[child] = turn
                elif item["kind"] == "interacted":
                    # Codex may omit model and effort when resuming a finished worker.
                    check(child in workers and workers[child][1] and child not in pending,
                          "follow-up without a completed worker")
                    params = item.get("model"), item.get("reasoning_effort")
                    check(all(value is None or value == setting
                              for value, setting in zip(params, workers[child][0])),
                          "conflicting follow-up settings")
                    pending[child] = turn
                elif item["kind"] == "completed":
                    check(pending.pop(child, None) == turn, "missing or mismatched worker start")
                    workers[child][1].append((item["id"], turn))
                else:
                    raise Inconclusive("unsupported worker activity")
        elif kind == "event_msg" and event in ("turn_aborted", "error", "model_reroute", "model_rerouted"):
            raise Mismatch("runtime event " + event)
        elif kind == "event_msg" and event == "task_started":
            turn, root = data["turn_id"], data["root_turn_id"]
            if roots is None and started:
                raise Inconclusive("multiple lead turns, use a fresh session for each request")
            check(turn and root and turn not in started and
                  (turn == root if roots is None else root in roots and turn not in roots),
                  "unbound or duplicate turn")
            started[turn] = root
        elif kind in ("turn_context", "token_usage_record") or (kind == "event_msg" and event == "task_complete"):
            turn = data["turn_id"]
            check(turn in started and started[turn] == data["root_turn_id"] and turn not in done,
                  "conflicting turn identity or completion")
            if kind == "turn_context":
                check((data["model"], data["effort"]) == expected, "turn settings mismatch")
                contexts.add(turn)
            elif kind == "token_usage_record":
                response = data["response_id"]
                check(data["thread_id"] == thread and data["model"] == model,
                      "usage model or thread mismatch")
                check(isinstance(response, str) and response.strip() and response not in responses
                      and data["usage"]["output_tokens"] > 0, "missing or reused response")
                responses.add(response)
                count += 1
                usage.add(turn)
            else:
                done.add(turn)
        elif kind == "session_meta":
            raise Mismatch("unexpected session metadata")
    check(applied and started and started.keys() == contexts == usage == done,
          "missing settings, usage or completed turn")
    check(not pending, "unfinished worker activity")
    return started, workers, dict(thread=thread, model=model, effort=effort, turns=len(done), responses=count)


def audit(parent, required, solo):
    home = Path(os.getenv("CODEX_HOME") or Path.home() / ".codex").resolve()
    uri = (home / "state_5.sqlite").as_uri() + "?mode=ro"
    with closing(sqlite3.connect(uri, uri=True)) as db:
        db.execute("BEGIN")
        lead = db.execute("SELECT rollout_path, agent_role, model, reasoning_effort "
                          "FROM threads WHERE id=?", (parent,)).fetchone()
        edges = db.execute("""SELECT e.child_thread_id, t.rollout_path, t.agent_role,
                                     t.model, t.reasoning_effort
                              FROM thread_spawn_edges e LEFT JOIN threads t ON e.child_thread_id=t.id
                              WHERE e.parent_thread_id=? ORDER BY e.child_thread_id""", (parent,)).fetchall()
    check(lead and lead[1] is None, "missing lead or supplied ID is a worker")
    check(all(re.fullmatch(r"[A-Za-z0-9_.-]{1,80}", field) for field in lead[2:]),
          "invalid lead configuration")
    responses = set()
    rows = records(home, lead[0], parent, None, None)
    roots, workers, summary = inspect_thread(rows, parent, lead[2:], None, responses)
    check(not solo or not edges, "expected a solo run")
    check(len(edges) == len(workers) and {edge[0] for edge in edges} == workers.keys(),
          "worker activity differs from recorded direct children")
    results, worker_turns = [], set()
    for child, filename, role, model, effort in edges:
        check(str(UUID(child)) == child and child != parent and role, "invalid worker identity")
        expected = profile(home, role)
        params, completions = workers[child]
        check((model, effort) == params == expected, role + " model or effort mismatch")
        rows = records(home, filename, child, parent, role)
        turns, _, result = inspect_thread(rows, child, expected, roots, responses)
        # Codex encodes the worker turn ID in each completion on the lead.
        check(completions == [("subagent-completed-" + turn, root) for turn, root in turns.items()],
              "worker turns differ from lead activity")
        check(worker_turns.isdisjoint(turns), "reused worker turn")
        worker_turns.update(turns)
        results.append(dict(role=role, **result))
    missing = {"pstack-" + name for name in required} - {r["role"] for r in results}
    check(not missing, "missing required roles " + ", ".join(sorted(missing)))
    return dict(status="PASS", parent=summary, children=results)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("parent", metavar="PARENT_THREAD_ID", type=UUID)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--require", nargs="+", choices=sorted(EFFORT), default=[],
                       help="minimum required roles, otherwise audit whatever ran")
    group.add_argument("--solo", action="store_true", help="require zero direct workers")
    args = parser.parse_args()
    try:
        result = audit(str(args.parent), args.require, args.solo)
    except Mismatch as exc:
        print(json.dumps(dict(status="FAIL", reason=str(exc))), file=sys.stderr)
        return 1
    except Inconclusive as exc:
        print(json.dumps(dict(status="INCONCLUSIVE", reason=str(exc))), file=sys.stderr)
        return 2
    except (OSError, sqlite3.Error, ValueError, KeyError, AttributeError, TypeError, RuntimeError):
        # Parser errors and paths can include private session data.
        print('{"status":"INCONCLUSIVE","reason":"missing or unreadable local evidence"}', file=sys.stderr)
        return 2
    print(json.dumps(result))
    return 0


if __name__ == "__main__":
    sys.exit(main())
