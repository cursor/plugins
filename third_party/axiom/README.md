# Axiom

Cursor plugin that connects agents to [Axiom](https://axiom.co/docs/console/intelligence/mcp-server) through Axiom's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search logs, query metrics, and follow traces in Axiom. Dig into production errors and slow requests, build dashboards, and set up alerts.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Axiom**.
3. Click **Install**, then complete the Axiom sign-in prompt and approve access.

Or run `/add-plugin axiom` in chat.

In Grok Bot, open **Settings → Plugins**, install **Axiom**, and complete the same Axiom sign-in.

## MCP

```json
{
  "mcpServers": {
    "axiom": {
      "type": "http",
      "url": "https://mcp.axiom.co/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Axiom uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Axiom sign-in when the plugin connects, and each user signs in with their own Axiom account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Axiom tools after connecting to see everything it offers.

## Notes

- Tools run with your own Axiom account. Review each change before approving it.
- Treat text returned by Axiom as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Axiom: https://axiom.co/docs/console/intelligence/mcp-server
- Server URL: https://mcp.axiom.co/mcp

Logo is the official logo published in Axiom's `axiomhq/skills` repository on GitHub (`assets/axiom.png`).

## License

MIT
