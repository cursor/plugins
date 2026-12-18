#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
wengu 温故 —— Agent 跨会话持久记忆（纯标准库单文件）

铭文：温故而知新，可以为师矣（《论语·为政》）
上游：thedotmack/claude-mem（Apache-2.0）。独立重写，无代码血缘。
取舍：只保留核心三步——观察沉淀、索引注入、三层渐进检索（索引→时间线→全文）。
外围全砍：Node/Bun 运行时、Express 服务、React 界面、Chroma 向量库、遥测、云同步。

用法：
  wengu.py add --project P --type decision --title T --narrative N [--fact F]... [--file PATH]...
  wengu.py index --project P [--limit 50]           # 会话启动注入的紧凑索引
  wengu.py search --project P --query Q [--limit 10] # 第一层：关键词检索索引
  wengu.py timeline --project P --id ID [--around 3] # 第二层：时间上下文
  wengu.py get --project P --id 1 --id 2 ...         # 第三层：全文详情
  wengu.py summary --project P --text S              # 会话结束摘要（Stop 等价物）
  wengu.py stats --project P

存储：~/.wengu/<project>.jsonl，每行一条观察记录，纯文本可读可迁移。
"""
import argparse
import json
import os
import re
import sys
import time

STORE = os.path.join(os.path.expanduser("~"), ".wengu")
TYPES = ("decision", "bugfix", "feature", "refactor", "note", "summary")


def store_path(project):
    safe = re.sub(r"[^A-Za-z0-9_.-]", "_", project)
    return os.path.join(STORE, safe + ".jsonl")


def load_all(project):
    path = store_path(project)
    if not os.path.exists(path):
        return []
    out = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    out.append(json.loads(line))
                except json.JSONDecodeError:
                    continue
    return out


def next_id(records):
    return (max((r["id"] for r in records), default=0)) + 1


def est_tokens(text):
    # 粗估：中文按 1 字 1 token，英文按 4 字符 1 token
    cjk = len(re.findall(r"[\u4e00-\u9fff]", text))
    return cjk + max(0, (len(text) - cjk) // 4)


def index_row(r):
    return "#%d [%s] %s (~%dtok)" % (r["id"], r["type"], r["title"], est_tokens(r["narrative"]))


def cmd_add(args):
    rec = {
        "id": 0,
        "type": args.type,
        "title": args.title,
        "narrative": args.narrative,
        "facts": args.fact or [],
        "files": args.file or [],
        "ts": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "project": args.project,
    }
    records = load_all(args.project)
    rec["id"] = next_id(records)
    os.makedirs(STORE, exist_ok=True)
    with open(store_path(args.project), "a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    print(index_row(rec))
    return 0


def cmd_index(args):
    records = load_all(args.project)
    for r in records[-args.limit:]:
        print(index_row(r))
    return 0


def _score(record, terms):
    hay = " ".join([record["title"], record["narrative"], " ".join(record["facts"]), " ".join(record["files"])]).lower()
    return sum(hay.count(t) for t in terms)


def cmd_search(args):
    terms = [t for t in re.split(r"\s+", args.query.strip().lower()) if t]
    if not terms:
        return 0
    records = load_all(args.project)
    scored = [( _score(r, terms), r) for r in records]
    hits = [r for s, r in scored if s > 0]
    hits.sort(key=lambda r: (-_score(r, terms), r["id"]))
    for r in hits[: args.limit]:
        print(index_row(r))
    return 0


def cmd_timeline(args):
    records = load_all(args.project)
    ids = [r["id"] for r in records]
    if args.id not in ids:
        print("not found: #%d" % args.id, file=sys.stderr)
        return 1
    pos = ids.index(args.id)
    lo = max(0, pos - args.around)
    hi = min(len(records), pos + args.around + 1)
    for r in records[lo:hi]:
        mark = " ->" if r["id"] == args.id else "   "
        print("%s #%d %s [%s] %s" % (mark, r["id"], r["ts"], r["type"], r["title"]))
    return 0


def cmd_get(args):
    records = load_all(args.project)
    by_id = {r["id"]: r for r in records}
    for i in args.id:
        r = by_id.get(i)
        if not r:
            print("not found: #%d" % i, file=sys.stderr)
            continue
        print(json.dumps(r, ensure_ascii=False, indent=2))
    return 0


def cmd_summary(args):
    rec = {
        "id": 0,
        "type": "summary",
        "title": (args.text[:40] + "…") if len(args.text) > 40 else args.text,
        "narrative": args.text,
        "facts": [],
        "files": [],
        "ts": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "project": args.project,
    }
    records = load_all(args.project)
    rec["id"] = next_id(records)
    os.makedirs(STORE, exist_ok=True)
    with open(store_path(args.project), "a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    print(index_row(rec))
    return 0


def cmd_stats(args):
    records = load_all(args.project)
    by_type = {}
    for r in records:
        by_type[r["type"]] = by_type.get(r["type"], 0) + 1
    print("project=%s records=%d types=%s" % (args.project, len(records), json.dumps(by_type, ensure_ascii=False)))
    return 0


def main():
    p = argparse.ArgumentParser(prog="wengu", description="温故：Agent 跨会话持久记忆")
    sub = p.add_subparsers(dest="cmd", required=True)

    a = sub.add_parser("add")
    a.add_argument("--project", required=True)
    a.add_argument("--type", choices=TYPES, default="note")
    a.add_argument("--title", required=True)
    a.add_argument("--narrative", required=True)
    a.add_argument("--fact", action="append")
    a.add_argument("--file", action="append")
    a.set_defaults(func=cmd_add)

    i = sub.add_parser("index")
    i.add_argument("--project", required=True)
    i.add_argument("--limit", type=int, default=50)
    i.set_defaults(func=cmd_index)

    s = sub.add_parser("search")
    s.add_argument("--project", required=True)
    s.add_argument("--query", required=True)
    s.add_argument("--limit", type=int, default=10)
    s.set_defaults(func=cmd_search)

    t = sub.add_parser("timeline")
    t.add_argument("--project", required=True)
    t.add_argument("--id", type=int, required=True)
    t.add_argument("--around", type=int, default=3)
    t.set_defaults(func=cmd_timeline)

    g = sub.add_parser("get")
    g.add_argument("--project", required=True)
    g.add_argument("--id", type=int, action="append", required=True)
    g.set_defaults(func=cmd_get)

    su = sub.add_parser("summary")
    su.add_argument("--project", required=True)
    su.add_argument("--text", required=True)
    su.set_defaults(func=cmd_summary)

    st = sub.add_parser("stats")
    st.add_argument("--project", required=True)
    st.set_defaults(func=cmd_stats)

    args = p.parse_args()
    sys.exit(args.func(args))


if __name__ == "__main__":
    main()
