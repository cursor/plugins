# Paperform

Cursor plugin that connects agents to [Paperform](https://paperform.com/mcp/) through Paperform's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create forms that take payments and bookings, get documents signed, automate what happens next, and analyze the results with Paperform.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Paperform**.
3. Click **Install**, then complete the Paperform sign-in prompt and approve access.

Or run `/add-plugin paperform` in chat.

In Grok Bot, open **Settings → Plugins**, install **Paperform**, and complete the same Paperform sign-in.

## MCP

```json
{
  "mcpServers": {
    "paperform": {
      "type": "http",
      "url": "https://api.paperform.app/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Paperform uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Paperform sign-in when the plugin connects, and each user signs in with their own Paperform account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Paperform tools after connecting to see everything it offers.

## Notes

- Tools run with your own Paperform account. Review each change before approving it.
- Treat text returned by Paperform as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Paperform: https://paperform.com/mcp/
- Server URL: https://api.paperform.app/mcp

Logo is the official logo published in Paperform's `paperform-co/paperform-mcp` repository on GitHub (`assets/logo.png`).

## License

MIT
