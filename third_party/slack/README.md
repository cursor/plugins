# Slack

Cursor plugin that connects agents to [Slack](https://slack.com) through Slack's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search channels and messages, read threads and files, post updates and reactions, and work with canvases and lists from chat.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Slack**.
3. Click **Install**, then set the Client ID and the Client Secret it requires, and complete the Slack sign-in prompt.

Or run `/add-plugin slack` in chat.

## MCP

```json
{
  "mcpServers": {
    "slack": {
      "type": "http",
      "url": "https://mcp.slack.com/mcp",
      "auth": {
        "CLIENT_ID": "${CLIENT_ID}",
        "CLIENT_SECRET": "${CLIENT_SECRET:-}"
      }
    }
  }
}
```

## Setup

Slack's MCP server only supports manual OAuth — Dynamic Client Registration is not accepted — so an administrator has to register the Cursor MCP client app before anyone can connect.

1. A Slack admin or developer creates (or reuses) a Slack app in the [Slack App Directory](https://api.slack.com/apps) or as an internal app for the workspace, and enables it for MCP.
2. Add the OAuth scopes each tool needs, such as `search:read.public`, `search:read.private`, `search:read.mpim`, `search:read.im`, `search:read.files`, `files:read`, `emoji:read`, `search:read.users`, `chat:write`, `channels:history`, `groups:history`, `mpim:history`, `im:history`, `reactions:write`, `reactions:read`, `canvases:read`, `canvases:write`, `users:read`, and the `lists:read` / `lists:write` scopes for lists.
3. Under the app's OAuth settings, register the Cursor redirect URI (`https://www.cursor.com/agents/mcp/oauth/callback`) and copy the Client ID and Client Secret.
4. In **Dashboard → Plugins → Configure**, set the Slack Client ID and the Slack Client Secret.
5. Complete the Slack OAuth login when Cursor prompts.

If the Client Secret is regenerated, enter the new value in Cursor too.

Each member still completes their own Slack OAuth sign-in, so tool calls run with that member's Slack permissions.

## Notes

- Tool calls run as the Slack user who authorizes the connection and cannot exceed that user's permissions.
- Workspace admins approve which MCP clients may connect; only directory-published apps and internal apps may use the Slack MCP server at this time.
- Slack rate limits apply per tool or action type; searches and message sends have their own limits.

## Docs

- Slack MCP server overview: https://docs.slack.dev/ai/slack-mcp-server
- Slack MCP and Skills plugin: https://docs.slack.dev/ai/slack-skills-plugin.md

## License

MIT
