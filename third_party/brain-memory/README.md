# Brain Memory

Cursor plugin that connects agents to [Brain Memory](https://brainmemory.ai) through Brain Memory's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Long-term memory shared across your AI tools. It remembers your decisions, preferences and lessons, with your consent, and recalls them in Grok, ChatGPT, Claude and Cursor, so you never re-explain yourself.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Brain Memory** and click Install.
3. Complete the Brain Memory sign-in prompt.

Or run `/add-plugin brain-memory`.

## MCP

```json
{
  "mcpServers": {
    "brain-memory": {
      "type": "http",
      "url": "https://mcp.brainmemory.ai/mcp",
      "placement": "server"
    }
  }
}
```

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

Brain Memory supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Brain Memory account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Recall | Search the user's long-term memory, see an overview of it, and get maintenance proposals without changing anything. | `brain_recall`, `brain_status`, `brain_review` |
| Memories | Save a decision, preference, lesson or fact, pin or unpin a memory, and archive one so it no longer comes up. | `brain_memorize`, `brain_pin`, `brain_unpin`, `brain_forget` |
| Reminders | Set a reminder when the user asks for one, mark it done, move it to a later date, cancel it or reopen it. | `brain_remind` |
| Review | List memories waiting for the user's review and approve or reject them. | `brain_pending`, `brain_verify` |
| Brains | Switch which of the account's Brain Cloud brains the connector reads and writes. | `brain_use` |
| Shared brains | Search a shared brain the user belongs to, list their shared brains, and put a suggested entry in the user's own inbox. | `team_recall`, `team_status`, `team_suggest` |

## Docs

- Website: https://brainmemory.ai
- Tool reference: https://brainmemory.ai/docs/reference/connector/
- Server URL: https://mcp.brainmemory.ai/mcp

Logo is the Brain Memory logo from the vendor's plugin submission.

## License

MIT
