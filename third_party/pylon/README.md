# Pylon

Cursor plugin that connects agents to [Pylon](https://www.usepylon.com) through Pylon's remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Work with a Pylon workspace's support data: issues and their messages, accounts, contacts, knowledge base articles, feature requests, tasks and projects, macros, and triggers.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Pylon**.
3. Click **Install**, then complete the Pylon sign-in prompt.

Or run `/add-plugin pylon` in chat.

## MCP

```json
{
  "mcpServers": {
    "pylon": {
      "type": "http",
      "url": "https://mcp.usepylon.com"
    }
  }
}
```

Auth is OAuth with PKCE through Pylon sign-in at `o.auth.usepylon.com`. Pylon supports dynamic client registration, so there is no client ID, secret, or API key to configure. Each person signs in to Pylon, so tool calls run with that person's Pylon role and permissions. The signed-in user needs the **MCP Access** permission, which the standard Member and Admin roles include.

The server is the source of truth for tool names and schemas. Available tools depend on your workspace, plan, and permissions.

## Notes

- You need a Pylon account. Sign up at https://www.usepylon.com.
- This plugin uses Pylon's US endpoint. EU workspaces use `https://mcp.eu.usepylon.com`; copy your workspace's URL from **Settings → AI Controls → MCP Server** in Pylon.
- Replies to customers go straight out on the issue's channel (Slack, email, chat, and so on) and can't be unsent. Review any reply before approving the tool call in Cursor.

## Docs

- Pylon MCP: https://docs.usepylon.com/pylon-docs/integrations/pylon-mcp
- Connecting to the Pylon MCP Server: https://support.usepylon.com/articles/2407390554-connecting-to-the-pylon-mcp-server?lang=en
- Server URL: https://mcp.usepylon.com

Logo is Pylon's mark, the web clip icon published on usepylon.com.

## License

MIT
