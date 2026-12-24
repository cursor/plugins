#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
wengu_mcp —— 温故 MCP stdio 服务（JSON-RPC 2.0 over stdio，零依赖）

照道统算子谱模式：initialize → tools/list → tools/call，换行分隔 JSON。
与 wengu.py 同目录部署，复用其存储与检索逻辑。

本机验证：
  echo '{"jsonrpc":"2.0","id":0,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"0"}}}' | python3 wengu_mcp.py
"""
import contextlib
import io
import json
import sys

sys.path.insert(0, __file__.rsplit("/", 1)[0])

import wengu  # noqa: E402


def quiet(fn, *args):
    """执行 wengu 命令函数并吞掉其 stdout 打印，避免污染 stdio 协议流。"""
    with contextlib.redirect_stdout(io.StringIO()):
        return fn(*args)

SERVER_INFO = {"name": "wengu", "version": "1.0.0"}
PROTOCOL_VERSION = "2024-11-05"

TOOLS = [
    {
        "name": "wengu_add",
        "description": "沉淀一条观察记录（决策/修复/功能/笔记）",
        "inputSchema": {
            "type": "object",
            "properties": {
                "project": {"type": "string", "description": "项目名"},
                "type": {"type": "string", "enum": list(wengu.TYPES), "description": "记录类型"},
                "title": {"type": "string", "description": "一句话标题"},
                "narrative": {"type": "string", "description": "叙述"},
                "facts": {"type": "array", "items": {"type": "string"}, "description": "事实清单"},
                "files": {"type": "array", "items": {"type": "string"}, "description": "涉及文件"},
            },
            "required": ["project", "title", "narrative"],
        },
    },
    {
        "name": "wengu_index",
        "description": "会话启动注入的紧凑索引（每条约 10-20 token）",
        "inputSchema": {
            "type": "object",
            "properties": {
                "project": {"type": "string"},
                "limit": {"type": "integer", "default": 50},
            },
            "required": ["project"],
        },
    },
    {
        "name": "wengu_search",
        "description": "第一层检索：关键词打分返回索引行",
        "inputSchema": {
            "type": "object",
            "properties": {
                "project": {"type": "string"},
                "query": {"type": "string"},
                "limit": {"type": "integer", "default": 10},
            },
            "required": ["project", "query"],
        },
    },
    {
        "name": "wengu_timeline",
        "description": "第二层检索：某条记录的时间上下文",
        "inputSchema": {
            "type": "object",
            "properties": {
                "project": {"type": "string"},
                "id": {"type": "integer"},
                "around": {"type": "integer", "default": 3},
            },
            "required": ["project", "id"],
        },
    },
    {
        "name": "wengu_get",
        "description": "第三层检索：按 ID 取全文详情",
        "inputSchema": {
            "type": "object",
            "properties": {
                "project": {"type": "string"},
                "ids": {"type": "array", "items": {"type": "integer"}},
            },
            "required": ["project", "ids"],
        },
    },
    {
        "name": "wengu_summary",
        "description": "会话结束沉淀摘要（Stop 等价物）",
        "inputSchema": {
            "type": "object",
            "properties": {
                "project": {"type": "string"},
                "text": {"type": "string"},
            },
            "required": ["project", "text"],
        },
    },
    {
        "name": "wengu_stats",
        "description": "项目记录统计",
        "inputSchema": {
            "type": "object",
            "properties": {"project": {"type": "string"}},
            "required": ["project"],
        },
    },
]


class Args:
    def __init__(self, **kw):
        self.__dict__.update(kw)


def call_tool(name, a):
    if name == "wengu_add":
        quiet(wengu.cmd_add, Args(project=a["project"], type=a.get("type", "note"),
                                  title=a["title"], narrative=a["narrative"],
                                  fact=a.get("facts"), file=a.get("files")))
        return "ok"
    if name == "wengu_index":
        lines = []
        records = wengu.load_all(a["project"])
        for r in records[-a.get("limit", 50):]:
            lines.append(wengu.index_row(r))
        return "\n".join(lines) or "(empty)"
    if name == "wengu_search":
        lines = []
        terms = [t for t in a["query"].strip().lower().split() if t]
        records = wengu.load_all(a["project"])
        scored = [(wengu._score(r, terms), r) for r in records]
        hits = [r for s, r in scored if s > 0]
        hits.sort(key=lambda r: (-wengu._score(r, terms), r["id"]))
        for r in hits[: a.get("limit", 10)]:
            lines.append(wengu.index_row(r))
        return "\n".join(lines) or "(no hits)"
    if name == "wengu_timeline":
        records = wengu.load_all(a["project"])
        ids = [r["id"] for r in records]
        target = a["id"]
        if target not in ids:
            return "not found: #%d" % target
        pos = ids.index(target)
        lo = max(0, pos - a.get("around", 3))
        hi = min(len(records), pos + a.get("around", 3) + 1)
        lines = []
        for r in records[lo:hi]:
            mark = " ->" if r["id"] == target else "   "
            lines.append("%s #%d %s [%s] %s" % (mark, r["id"], r["ts"], r["type"], r["title"]))
        return "\n".join(lines)
    if name == "wengu_get":
        records = wengu.load_all(a["project"])
        by_id = {r["id"]: r for r in records}
        found = [by_id[i] for i in a["ids"] if i in by_id]
        return json.dumps(found, ensure_ascii=False, indent=2) or "(empty)"
    if name == "wengu_summary":
        quiet(wengu.cmd_summary, Args(project=a["project"], text=a["text"]))
        return "ok"
    if name == "wengu_stats":
        records = wengu.load_all(a["project"])
        by_type = {}
        for r in records:
            by_type[r["type"]] = by_type.get(r["type"], 0) + 1
        return json.dumps({"project": a["project"], "records": len(records), "types": by_type}, ensure_ascii=False)
    raise ValueError("unknown tool: " + name)


def handle(msg):
    method = msg.get("method")
    mid = msg.get("id")
    is_notification = "id" not in msg

    if method == "initialize":
        return {"jsonrpc": "2.0", "id": mid, "result": {
            "protocolVersion": PROTOCOL_VERSION,
            "capabilities": {"tools": {}},
            "serverInfo": SERVER_INFO,
        }}
    if method == "notifications/initialized":
        return None
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": mid, "result": {"tools": TOOLS}}
    if method == "tools/call":
        params = msg.get("params", {})
        name = params.get("name")
        arguments = params.get("arguments", {})
        try:
            result = call_tool(name, arguments)
            return {"jsonrpc": "2.0", "id": mid, "result": {
                "content": [{"type": "text", "text": str(result)}], "isError": False}}
        except Exception as e:  # noqa: BLE001
            return {"jsonrpc": "2.0", "id": mid, "result": {
                "content": [{"type": "text", "text": "error: %s" % e}], "isError": True}}
    if mid is not None:
        return {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": "method not found: %s" % method}}
    return None


def main():
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        resp = handle(msg)
        if resp is not None:
            sys.stdout.write(json.dumps(resp, ensure_ascii=False) + "\n")
            sys.stdout.flush()


if __name__ == "__main__":
    main()
