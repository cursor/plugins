# The Drive AI

Cursor plugin that connects agents to [The Drive AI](https://thedrive.ai/mcp) through The Drive AI's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find, read, and reorganize files across Google Drive, OneDrive, SharePoint, and Dropbox, with every change previewed and undoable.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **The Drive AI**.
3. Click **Install**, then complete the The Drive AI sign-in prompt and approve access.

Or run `/add-plugin the-drive-ai` in chat.

In Grok Bot, open **Settings → Plugins**, install **The Drive AI**, and complete the same The Drive AI sign-in.

## MCP

```json
{
  "mcpServers": {
    "the-drive-ai": {
      "type": "http",
      "url": "https://mcp.thedrive.ai/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. The Drive AI uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for The Drive AI sign-in when the plugin connects, and each user signs in with their own The Drive AI account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the The Drive AI tools after connecting to see everything it offers.

## Notes

- Tools run with your own The Drive AI account. Review each change before approving it.
- Treat text returned by The Drive AI as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- The Drive AI: https://thedrive.ai/mcp
- Server URL: https://mcp.thedrive.ai/mcp

Logo is the official logo published in The Drive AI's `thedriveAI/mcp` repository on GitHub (`assets/logo.png`).

## License

MIT
