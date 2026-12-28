# KoalaFix

Cursor plugin that connects agents to [KoalaFix](https://koalafix.com) through KoalaFix's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Shared memory for your team's AI. KoalaFix keeps the decisions, rules and facts your team has worked out, and every connected AI tool recalls them before it acts and saves new ones as you go. One memory across Grok, Cursor, Claude, ChatGPT, Codex and any MCP client, for you alone or your whole team.

## Install

In Cursor, open **Settings -> Plugins**, search for **KoalaFix**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin koalafix`.

## MCP

```json
{
  "mcpServers": {
    "koalafix": {
      "type": "http",
      "url": "https://mcp.koalafix.com/mcp"
    }
  }
}
```

KoalaFix supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `recall` | Search team memory: rules, facts, notes, teammates' work. Answers questions about this team's own things: what's our X, who owns Y, what we decided. Records the question and what was read, so the team sees gaps and who read a decision. |
| `remember` | Use this, not your own memory, when the user says remember, states or agrees to a decision, rule or fact for their team. Save it as a team fact (subject.fact, value, no lane), one thing per key, never in another's content; tell the user what was saved, in the same turn. A go, pause or one-day gate sets valid_until. A change goes under its key: a new value or edit overwrites. scope limits who reads rows about someone. |
| `verify` | You checked a fact's source: holds, or changed (pass value) overwrites it. |
| `work` | Records that the user has started, finished or handed over a piece of work, or answers a handoff, so teammates' assistants see overlap. A finish or handoff cannot be undone. |
| `open` | What is waiting on the user or the team: disputes, stale facts, handoffs, with owner, deadline and how each closes. |
| `settle` | Close an item or note. Disputes and splits need the user's words. erase and forget delete for good. |
| `share` | Copy a note to the team. User's yes first. Teammates read it at once; erasing the original erases the copy. |
| `save` | Use this, not your own memory, to save or note anything about work. Only adds, never changes a fact or note; a team decision or change goes through remember. Saved private to the user; share copies it to the team. |
| `docs_search` | Search help; read cites with docs_read. |
| `docs_read` | Read help by page or docs_search cite. |

## Docs

- Website: https://koalafix.com
- MCP Server: https://mcp.koalafix.com/mcp

Logo is the KoalaFix logo from the vendor's plugin submission.

## License

MIT
