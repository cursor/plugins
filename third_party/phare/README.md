# Phare

Cursor plugin that connects agents to [Phare](https://phare.io/mcp) through Phare's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check and manage the uptime monitors, incidents, maintenance windows, and status pages of your Phare organization.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Phare**.
3. Click **Install**, then complete the Phare sign-in prompt and approve access.

Or run `/add-plugin phare` in chat.

In Grok Bot, open **Settings → Plugins**, install **Phare**, and complete the same Phare sign-in.

## MCP

```json
{
  "mcpServers": {
    "phare": {
      "type": "http",
      "url": "https://mcp.phare.io/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Phare uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Phare sign-in when the plugin connects, and each user signs in with their own Phare account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Phare tools after connecting to see everything it offers.

## Notes

- Tools run with your own Phare account. Review each change before approving it.
- Treat text returned by Phare as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Phare: https://phare.io/mcp
- Server URL: https://mcp.phare.io/mcp

Logo is the official logo published in Phare's `phare/cursor-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
