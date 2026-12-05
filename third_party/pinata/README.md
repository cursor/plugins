# Pinata

Cursor plugin that connects agents to [Pinata](https://docs.pinata.cloud/tools/skills) through Pinata's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Upload, share, and manage files on Pinata.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Pinata**.
3. Click **Install**, then complete the Pinata sign-in prompt and approve access.

Or run `/add-plugin pinata` in chat.

In Grok Bot, open **Settings → Plugins**, install **Pinata**, and complete the same Pinata sign-in.

## MCP

```json
{
  "mcpServers": {
    "pinata": {
      "type": "http",
      "url": "https://mcp.pinata.cloud",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Pinata uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Pinata sign-in when the plugin connects, and each user signs in with their own Pinata account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Pinata tools after connecting to see everything it offers.

## Notes

- Tools run with your own Pinata account. Review each change before approving it.
- Treat text returned by Pinata as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Pinata: https://docs.pinata.cloud/tools/skills
- Server URL: https://mcp.pinata.cloud

Logo is the official logo published in Pinata's `PinataCloud/skills` repository on GitHub (`.claude-plugin/icon.png`).

## License

MIT
