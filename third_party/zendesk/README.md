# Zendesk

Cursor plugin that connects agents to [Zendesk](https://www.zendesk.com/) through Zendesk's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Bring live Zendesk support context into the agent: investigate tickets, customer history, queues, knowledge, and operational activity; draft replies and internal notes for review; and make controlled updates using your existing Zendesk permissions.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Zendesk**.
3. Click **Install**, then complete the Zendesk sign-in prompt: enter your Zendesk subdomain, choose **Switch to agent sign-in**, sign in, and approve access.

Or run `/add-plugin zendesk` in chat.

In Grok Bot, open **Settings → Plugins**, install **Zendesk**, and complete the same Zendesk sign-in.

## MCP

```json
{
  "mcpServers": {
    "zendesk": {
      "type": "http",
      "url": "https://mcp.zendesk.com/integrations/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1 authorization code with PKCE (S256) against Zendesk's authorization server at `mcp.zendesk.com/integrations/mcp/oauth`, with the `read` and `write` scopes. The server answers unauthenticated requests with `401` and a `WWW-Authenticate` challenge pointing at `mcp.zendesk.com/.well-known/oauth-protected-resource/integrations/mcp`. One server URL serves every Zendesk account; you pick your account by entering its subdomain during sign-in. Each person signs in as themselves, so tool calls run with that agent's Zendesk role and permissions.

Zendesk's authorization server does not offer Dynamic Client Registration or Client ID Metadata Documents; Zendesk registers integrating clients itself. The OAuth flow runs server-side (`"placement": "server"`).

## Before you connect

Your Zendesk account must be enrolled in the Zendesk Bridge Open EAP. An admin turns it on in **Admin Center → AI → External AI**. Without it, sign-in or tool calls are refused.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Tickets | Find, read, and summarize tickets and their history; update tickets |
| Customers | Look up requesters and their past tickets |
| Queues | Review views and queues, such as urgent or unassigned work |
| Knowledge | Search help center articles |
| Drafts | Draft public replies and internal notes for review |

This table comes from Zendesk's description of the server; the live tool list was not checked, because the server requires a signed-in agent before it answers `tools/list`. The server is the source of truth for tool names and schemas. Available tools depend on your Zendesk plan and role.

## Notes

- Ticket updates and public replies reach customers and can't be undone. Review every write before approving the tool call.
- Revoke access by disconnecting the plugin in Cursor, or by removing the connection in Zendesk Admin Center.

## Docs

- Zendesk: https://www.zendesk.com/
- Server URL: https://mcp.zendesk.com/integrations/mcp

Logo is Zendesk's mark, the favicon published on zendesk.com, at 152×152.

## License

MIT
