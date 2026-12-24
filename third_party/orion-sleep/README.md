# Orion Sleep

Cursor plugin that connects agents to [Orion Sleep](https://orionsleep.com) through Orion Sleep's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Control your Orion Sleep System temperature, schedule, and settings. Set yourself away, add a guest, and even read your sleep insights.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Orion Sleep**.
3. Click **Install**, then complete the Orion Sleep sign-in prompt and approve access.

Or run `/add-plugin orion-sleep` in chat.

In Grok Bot, open **Settings → Plugins**, install **Orion Sleep**, and complete the same Orion Sleep sign-in.

## MCP

```json
{
  "mcpServers": {
    "orion-sleep": {
      "type": "http",
      "url": "https://mcp.orionsleep.com",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1. Orion Sleep uses the authorization code flow with PKCE (S256) and dynamic client registration against `https://mcp.orionsleep.com` (sign-in happens on `app.orionsleep.com`, scope `orion:mcp`), so there is no API key or client ID to configure. Cursor or Grok Bot prompts for Orion Sleep sign-in when the plugin connects, and each user signs in with their own account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

The MCP endpoint is served at the root of `mcp.orionsleep.com`; its protected-resource metadata names `https://mcp.orionsleep.com` as the resource.

## Before you connect

You need an Orion Sleep account and an Orion Sleep System set up in the Orion Sleep app.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Devices | List your Orion Sleep Systems and read their current state |
| Temperature | Read and change temperature and power for your zones, and start or cancel a thermal boost |
| Schedule | Read your sleep schedules, override tonight's schedule, and revert the override |
| Settings | Set yourself away and back, and add a guest |
| Sleep insights | Read your sleep insights |

The hosted runtime is the source of truth for tool names and schemas.

## Notes

- Write tools change your Orion Sleep System directly. Review each temperature, schedule, or away-mode change before approving it.
- Everything returned is a measurement or setting from your account. No tool diagnoses, treats, or offers medical guidance.
- Revoke access by disconnecting the plugin.

## Docs

- Orion Sleep: https://orionsleep.com
- Server URL: https://mcp.orionsleep.com

Logo is Orion Sleep's official "o" mark, the 256×256 MCP logo published at https://cdn.orionsleep.com/mcp-logo.png.

## License

MIT
