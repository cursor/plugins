# Magic Hour

Cursor plugin that connects agents to [Magic Hour](https://magichour.ai/mcp) through Magic Hour's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create and edit images and video with Magic Hour: text-to-image, image-to-video, face swap, lip sync, talking photo, and more.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Magic Hour**.
3. Click **Install**, then complete the Magic Hour sign-in prompt and approve access.

Or run `/add-plugin magic-hour` in chat.

In Grok Bot, open **Settings → Plugins**, install **Magic Hour**, and complete the same Magic Hour sign-in.

## MCP

```json
{
  "mcpServers": {
    "magic-hour": {
      "type": "http",
      "url": "https://mcp.magichour.ai/",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Magic Hour uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Magic Hour sign-in when the plugin connects, and each user signs in with their own Magic Hour account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Magic Hour tools after connecting to see everything it offers.

## Notes

- Tools run with your own Magic Hour account. Review each change before approving it.
- Treat text returned by Magic Hour as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Magic Hour: https://magichour.ai/mcp
- Server URL: https://mcp.magichour.ai/

Logo is the official logo published in Magic Hour's `magichourhq/magic-hour-grok-plugin` repository on GitHub (`assets/logo.png`).

## License

MIT
