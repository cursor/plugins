# Zarla

Cursor plugin that connects agents to [Zarla](https://www.zarla.com/features/mcp-website-builder) through Zarla's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build, edit, and publish websites. Zarla hosts them.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Zarla**.
3. Click **Install**, then complete the Zarla sign-in prompt and approve access.

Or run `/add-plugin zarla` in chat.

In Grok Bot, open **Settings → Plugins**, install **Zarla**, and complete the same Zarla sign-in.

## MCP

```json
{
  "mcpServers": {
    "zarla": {
      "type": "http",
      "url": "https://www.zarla.com/api/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Zarla uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Zarla sign-in when the plugin connects, and each user signs in with their own Zarla account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Zarla tools after connecting to see everything it offers.

## Notes

- Tools run with your own Zarla account. Review each change before approving it.
- Treat text returned by Zarla as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Zarla: https://www.zarla.com/features/mcp-website-builder
- Server URL: https://www.zarla.com/api/mcp

Logo is the official logo published in Zarla's `zarlahq/website-builder-mcp` repository on GitHub (`assets/zarla-mark-512.png`).

## License

MIT
