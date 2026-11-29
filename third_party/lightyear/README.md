# Lightyear

Cursor plugin that connects agents to [Lightyear](https://lightyear.com), the European investing platform, through Lightyear's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Analyze your balances and transactions, create and manage watchlists and price alerts, draft and edit investment plans, search and screen the instruments available on Lightyear, and draft orders that you review and approve in the Lightyear app.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Lightyear**.
3. Click **Install**, then complete the Lightyear sign-in prompt and approve the requested access.

Or run `/add-plugin lightyear` in chat.

## MCP

```json
{
  "mcpServers": {
    "lightyear": {
      "type": "http",
      "url": "https://mcp.lightyear.com"
    }
  }
}
```

The server lives at the root of `mcp.lightyear.com`; there is no `/mcp` suffix.

Auth is OAuth 2.1 authorization code with PKCE (S256) against Lightyear's authorization server at `api.lightyear.com`, with sign-in and consent on `lightyear.com`. An unauthenticated request returns `401` with `resource_metadata` pointing at `https://mcp.lightyear.com/.well-known/oauth-protected-resource`. Lightyear does not offer dynamic client registration; it identifies clients by [OAuth Client ID Metadata Document](https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/) and accepts Cursor's published client metadata (`https://cursor.com/oauth/mcp-client.json`), so there is no client ID or secret to configure. Cursor prompts for Lightyear sign-in when the plugin connects, and each user signs in with their own Lightyear account.

The server requests these scopes: `account:read`, `investment_plan:read`, `investment_plan:write`, `order_proposal:write`, `price_alert:read`, `price_alert:write`, `watchlist:read`, `watchlist:write`.

## Before you connect

You need a Lightyear account. Lightyear is a regulated brokerage: when you invest, your capital is at risk. The connection has the same access as your Lightyear account, limited to the scopes above.

**Orders are never placed from Cursor.** The agent can only draft an order proposal (`order_proposal:write`). Every proposal must be reviewed and approved by you in the Lightyear app before any order is submitted to the market, and nothing is bought or sold until you approve it there.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Account | Balances and transactions | — |
| Instruments | Search and screen stocks, ETFs, and other instruments available on Lightyear | — |
| Watchlists | List watchlists and their instruments | Create and edit watchlists |
| Price alerts | List price alerts | Create and edit price alerts |
| Investment plans | Read plans and their allocations | Draft and edit plans |
| Orders | — | Draft an order proposal for your approval in the Lightyear app |

The hosted server is the source of truth for tool names and schemas; the tool list is only available after sign-in.

## Notes

- Drafting an order proposal does not trade. Open the Lightyear app, review the proposal (instrument, side, quantity or amount, order type), and approve or discard it there. Treat any approval as final once submitted.
- Writes to watchlists, price alerts, and investment plans take effect in your Lightyear account immediately. Changing a plan's allocation or recurring payment changes what future contributions buy.
- Nothing from this plugin is investment advice. Lightyear does not offer advisory or portfolio-management services through this connection.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Lightyear: https://lightyear.com
- Server URL: https://mcp.lightyear.com
- Protected resource metadata: https://mcp.lightyear.com/.well-known/oauth-protected-resource
- Authorization server metadata: https://api.lightyear.com/.well-known/oauth-authorization-server

Logo is Lightyear's official mark, the icon published on lightyear.com.

## License

MIT
