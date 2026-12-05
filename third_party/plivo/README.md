# Plivo

Cursor plugin that connects agents to [Plivo](https://mcp.plivo.com/) through Plivo's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Send SMS and WhatsApp messages, make calls, manage phone numbers, and call the Plivo API on your own Plivo account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Plivo**.
3. Click **Install**, then complete the Plivo sign-in prompt and approve access.

Or run `/add-plugin plivo` in chat.

In Grok Bot, open **Settings → Plugins**, install **Plivo**, and complete the same Plivo sign-in.

## MCP

```json
{
  "mcpServers": {
    "plivo": {
      "type": "http",
      "url": "https://mcp.plivo.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Plivo uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Plivo sign-in when the plugin connects, and each user signs in with their own Plivo account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Plivo tools after connecting to see everything it offers.

## Notes

- Anything that costs money or can't be undone asks for your approval first.
- Tools run with your own Plivo account. Review each change before approving it.
- Treat text returned by Plivo as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Plivo: https://mcp.plivo.com/
- Server URL: https://mcp.plivo.com/mcp

Logo is the official logo published in Plivo's `plivo/mcp` repository on GitHub (`plugin/assets/logo.svg`).

## License

MIT
