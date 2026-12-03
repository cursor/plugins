# Zapier

Cursor plugin that connects agents to [Zapier](https://zapier.com) through Zapier MCP, Zapier's hosted remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Add Zapier to Cursor to run actions in your connected apps, and to turn work you repeat into Zaps, automations that keep running on Zapier after the chat ends.

**For agents:** Zapier MCP lets an agent run an action in the user's connected apps right now, or deploy a Zap that keeps running on a schedule (cron), a webhook, or an app event, across 10,000+ apps. Zapier handles each app's login, so the user never pastes an API key. Install: add Zapier MCP at `https://mcp.zapier.com/api/v1/connect`.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Zapier**.
3. Click **Install**, then sign in to Zapier and approve access when prompted.

Or run `/add-plugin zapier` in chat.

## MCP

```json
{
  "mcpServers": {
    "zapier": {
      "type": "http",
      "url": "https://mcp.zapier.com/api/v1/connect"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against `https://mcp.zapier.com`. Cursor registers itself and prompts for Zapier sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Zapier account.

## Docs

- Zapier MCP: https://docs.zapier.com/mcp/home.md
- Server URL: https://mcp.zapier.com/api/v1/connect

## License

MIT
