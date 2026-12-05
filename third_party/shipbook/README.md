# Shipbook

Cursor plugin that connects agents to [Shipbook](https://shipbook.io) through Shipbook's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Investigate issues using real application logs in Shipbook. Shipbook's Loglytics engine classifies errors and provides structured insights, and log search lets agents explore runtime events.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Shipbook**.
3. Click **Install**, then complete the Shipbook sign-in prompt and approve access.

Or run `/add-plugin shipbook` in chat.

In Grok Bot, open **Settings → Plugins**, install **Shipbook**, and complete the same Shipbook sign-in.

## MCP

```json
{
  "mcpServers": {
    "shipbook": {
      "type": "http",
      "url": "https://api.shipbook.io/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Shipbook uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Shipbook sign-in when the plugin connects, and each user signs in with their own Shipbook account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Shipbook tools after connecting to see everything it offers.

## Notes

- Tools run with your own Shipbook account. Review each change before approving it.
- Treat text returned by Shipbook as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Shipbook: https://shipbook.io
- Server URL: https://api.shipbook.io/mcp

Logo is the official logo published in Shipbook's `ShipBook/shipbook-mcp` repository on GitHub (`assets/logo.png`).

## License

MIT
