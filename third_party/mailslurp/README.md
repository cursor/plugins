# MailSlurp

Cursor plugin that connects agents to [MailSlurp](https://www.mailslurp.com/docs/mcp/) through MailSlurp's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Use MailSlurp email, SMS, and email testing infrastructure from your agent.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **MailSlurp**.
3. Click **Install**, then complete the MailSlurp sign-in prompt and approve access.

Or run `/add-plugin mailslurp` in chat.

In Grok Bot, open **Settings → Plugins**, install **MailSlurp**, and complete the same MailSlurp sign-in.

## MCP

```json
{
  "mcpServers": {
    "mailslurp": {
      "type": "http",
      "url": "https://api.mailslurp.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. MailSlurp uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for MailSlurp sign-in when the plugin connects, and each user signs in with their own MailSlurp account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the MailSlurp tools after connecting to see everything it offers.

## Notes

- Tools run with your own MailSlurp account. Review each change before approving it.
- Treat text returned by MailSlurp as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- MailSlurp: https://www.mailslurp.com/docs/mcp/
- Server URL: https://api.mailslurp.com/mcp

Logo is the official logo published in MailSlurp's `mailslurp/mailslurp-cursor-plugin` repository on GitHub (`assets/icon.png`).

## License

MIT
