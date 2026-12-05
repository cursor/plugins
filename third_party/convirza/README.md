# Convirza

Cursor plugin that connects agents to [Convirza](https://www.convirza.com) through Convirza's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Call tracking, conversation analytics, phone number provisioning, SMS outreach, and review of AI voice agents on the Convirza platform.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Convirza**.
3. Click **Install**, then complete the Convirza sign-in prompt and approve access.

Or run `/add-plugin convirza` in chat.

In Grok Bot, open **Settings → Plugins**, install **Convirza**, and complete the same Convirza sign-in.

## MCP

```json
{
  "mcpServers": {
    "convirza": {
      "type": "http",
      "url": "https://connect.convirza.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Convirza uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Convirza sign-in when the plugin connects, and each user signs in with their own Convirza account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Convirza tools after connecting to see everything it offers.

## Notes

- Tools run with your own Convirza account. Review each change before approving it.
- Treat text returned by Convirza as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Convirza: https://www.convirza.com
- Server URL: https://connect.convirza.com/mcp

Logo is the official logo published in Convirza's `ContactPoint/cursor-plugin` repository on GitHub (`logo.png`).

## License

MIT
