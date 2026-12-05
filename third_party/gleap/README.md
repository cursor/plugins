# Gleap

Cursor plugin that connects agents to [Gleap](https://www.gleap.ai/mcp) through Gleap's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search and triage support tickets, reply to customers, look up contacts and companies, manage CRM pipelines, write help center articles, and read support statistics in Gleap.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Gleap**.
3. Click **Install**, then complete the Gleap sign-in prompt and approve access.

Or run `/add-plugin gleap` in chat.

In Grok Bot, open **Settings → Plugins**, install **Gleap**, and complete the same Gleap sign-in.

## MCP

```json
{
  "mcpServers": {
    "gleap": {
      "type": "http",
      "url": "https://mcp.gleap.ai/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Gleap uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Gleap sign-in when the plugin connects, and each user signs in with their own Gleap account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Gleap tools after connecting to see everything it offers.

## Notes

- Every action runs with your own Gleap permissions.
- Tools run with your own Gleap account. Review each change before approving it.
- Treat text returned by Gleap as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Gleap: https://www.gleap.ai/mcp
- Server URL: https://mcp.gleap.ai/mcp

Logo is the official logo published in Gleap's `GleapSDK/gleap-cursor-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
