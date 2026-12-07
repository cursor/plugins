# Any.do

Cursor plugin that connects agents to [Any.do](https://www.any.do) through Any.do's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Any.do is a to-do list, planner, and calendar app with personal lists and shared workspaces for teams. Its MCP server lets the agent read and update the signed-in user's tasks, lists, reminders, calendar, and team boards.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Any.do**.
3. Click **Install**, then sign in with your own Any.do account and approve access.

Or run `/add-plugin anydo` in chat.

In Grok Bot, open **Settings → Plugins**, install **Any.do**, and complete the same Any.do sign-in.

## MCP

```json
{
  "mcpServers": {
    "anydo": {
      "type": "http",
      "url": "https://mcp.any.do/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Any.do uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Any.do sign-in when the plugin connects, and each user signs in with their own Any.do account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Tasks | Find tasks by title, date range, list, workspace, board, or section; create personal tasks, workspace tasks, and subtasks |
| Lists and boards | Read your personal lists and workspace boards and sections; create lists and boards |
| Reminders | Set one-time and recurring reminders |
| Calendar | View events from the calendars connected to Any.do |

This list comes from Any.do's MCP docs and its official agent plugin. The hosted server listed 30 tools when this plugin was added.

## Notes

- Any.do lets you review task and calendar edits before they are applied. Check new tasks, reminders, and changes to shared workspace boards before approving them, since teammates see them too.
- Any.do also serves an older SSE endpoint at `https://mcp.any.do/sse`. This plugin uses the Streamable HTTP endpoint.
- Revoke access by disconnecting the plugin.

## Docs

- Any.do MCP: https://support.any.do/en/articles/15505097-any-do-mcp
- Any.do for developers: https://www.any.do/developers
- Server URL: https://mcp.any.do/mcp

Logo is Any.do's official app icon, published in Any.do's `anydo/anydo-antigravity-plugin` repository on GitHub (`assets/anydo-logo.png`), resized to 256×256.

## License

MIT
