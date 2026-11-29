# TreasurySpring

Cursor plugin that connects agents to [TreasurySpring](https://treasuryspring.com), the institutional cash investment platform, through TreasurySpring's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Query the signed-in user's TreasurySpring portfolio in plain language: list entities, check current and historical holdings, track upcoming maturities, browse the fixed-term funds (FTFs) currently available to invest in, and pull the figures needed for portfolio and exposure reports. The server is read-only. It cannot place subscriptions, move cash, or change account settings.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **TreasurySpring**.
3. Click **Install**, then complete the TreasurySpring portal sign-in prompt and allow the connection.

Or run `/add-plugin treasuryspring` in chat.

In Grok Bot, open **Settings → Plugins**, install **TreasurySpring**, and complete the same TreasurySpring sign-in.

## MCP

```json
{
  "mcpServers": {
    "treasuryspring": {
      "type": "http",
      "url": "https://api.treasuryspring.com/api/v1/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against TreasurySpring's authorization server at `api.treasuryspring.com`, which hands the sign-in itself to TreasurySpring's Auth0 tenant. Cursor registers itself and prompts for TreasurySpring portal sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the `openid`, `profile`, `email`, and `offline_access` scopes; it publishes no finer-grained scopes, so read-only access is enforced by the tool set the server exposes rather than by scope. Each user signs in with their own portal account (the same login used at `app.treasuryspring.com`), and the connection sees only the data that account can see in the portal.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. TreasurySpring's registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

## Before you connect

You need an active TreasurySpring portal account. MCP access is included with the account at no extra charge; if you do not have one, contact your relationship manager or clients@treasuryspring.com. The agent inherits your portal permissions: entities and holdings you cannot see in the portal are not visible through the plugin either.

## What agents can do

| Area | Read-only access |
| --- | --- |
| Entities | Organisational structure and the accounts (entity codes) you manage |
| Current holdings | Live positions, values by currency, counterparty exposure, upcoming maturities |
| Historical holdings | Past positions and subscriptions for trend analysis and period reporting |
| Available fixed-term funds | Indications currently open for investment, with tenors and yields |

TreasurySpring documents four read-only data areas (entities, holdings, indications, historical holdings). The hosted server is the source of truth for tool names and schemas; see the [Getting Started guide](https://help.treasuryspring.com/en/articles/654244-getting-started-with-the-treasuryspring-mcp-server) for the current description. Ask the agent to "List my entities" as a read-only smoke test after connecting.

## Notes

- The server is strictly read-only: there are no tools that place subscriptions, move cash, modify preferences, or take any other action on the account. TreasurySpring has said write capabilities are on its roadmap and would require human approval; this plugin will be updated if that changes.
- If you manage several entities, name the entity code in the request ("Show holdings for entity ABC123"); list entities first to find the codes.
- Queries run against live portal data. Narrow large requests with date filters or entity codes.
- Treat the agent's figures as a first draft and validate them against the TreasurySpring Portal or its reports, which remain the source of truth.
- TreasurySpring logs every MCP query in its audit trail and states that your data is not used to train AI models.
- Revoke access by disconnecting the plugin in Cursor. There is no separate revocation step on the TreasurySpring side.

## Docs

- Getting started with the TreasurySpring MCP server: https://help.treasuryspring.com/en/articles/654244-getting-started-with-the-treasuryspring-mcp-server
- FAQ and troubleshooting: https://help.treasuryspring.com/en/articles/654707-faq-troubleshooting
- Overview post: https://treasuryspring.com/insights/mcp-server-ai-cash-investment
- Server URL: https://api.treasuryspring.com/api/v1/mcp

Logo is TreasurySpring's official webclip icon, published on treasuryspring.com.

## License

MIT
