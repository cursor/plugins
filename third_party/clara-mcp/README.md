# Clara

Cursor plugin that connects agents to [Clara](https://www.clara.com), the corporate card and spend management platform for finance teams in Latin America, through Clara's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

List the corporate cards on a Clara company account and their status, look up card transactions by card, date range, amount, or category, lock or unlock a card, attach a receipt or invoice to a transaction, and switch the active company. Card management only: Clara MCP does not issue cards, change limits, approve expenses, or move money.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Clara**.
3. Click **Install**, then complete the Clara sign-in prompt.

Or run `/add-plugin clara-mcp` in chat.

## MCP

```json
{
  "mcpServers": {
    "clara-mcp": {
      "type": "http",
      "url": "https://mx.clara.team/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) against Clara's Auth0 authorization server at `mx-login.clara.cc`. You sign in with your existing Clara account (email/password, Google, Microsoft, or passkey, depending on your account), so there is no API key, static token, or client ID to configure. Clara's authorization server does not offer Dynamic Client Registration; it accepts only client ID metadata documents that Clara has imported. At the time of writing Cursor's client document (`https://cursor.com/oauth/mcp-client.json`) was not yet imported, so the sign-in fails with `Unknown client` until Clara adds it.

This plugin points at Clara's **Mexico** server. Clara also runs separate servers for Brazil (`https://br.clara.team/mcp`) and Colombia (`https://co.clara.team/mcp`); use the one that matches your Clara account.

## Before you connect

You need an active Clara account in Mexico (or the matching country server) with the **Company Owner** or **Bookkeeper** role; other roles are not supported. The session is scoped to one company at a time, the last company you used on Clara web or mobile, until you switch with `switch_company`.

## What agents can do

| Area | Tools |
| --- | --- |
| Cards | `list_cards`, `lock_card`, `unlock_card` |
| Transactions | `list_transactions` (filter by card, date range, amount, or MCC category) |
| Documents | `upload-transaction-document` (attach a receipt or invoice to a transaction) |
| Companies | `list_companies`, `switch_company` |

Clara documents 7 tools at the time of writing. Clara MCP is in beta and Clara says the toolset will expand (expenses, reimbursements, limits, approvals); the hosted server is the source of truth for tool names and schemas. See [MCP Tools Reference](https://developers.clara.team/mcp/tools) for the current list. Call `list_companies` as a read-only smoke test after connecting.

## Notes

- `lock_card` and `unlock_card` take effect immediately. During the beta the confirmation may come back as plain text ("Ok") rather than a structured message; the operation still completes.
- `list_transactions` defaults to the current billing period when no date range is given, and `totalCount` reflects the returned rows, not the account total.
- Before `upload-transaction-document`, confirm the document matches the intended transaction (amount, merchant, date) so a file is not attached to the wrong charge.
- There is no self-service revocation yet; contact Clara support to revoke a connected tool's access.

## Docs

- Clara MCP overview: https://developers.clara.team/mcp/introduction
- Quickstart: https://developers.clara.team/mcp/quickstart
- Tools reference: https://developers.clara.team/mcp/tools
- Clara MCP product page: https://www.clara.com/developers/mcp
- Server URL: https://mx.clara.team/mcp

Logo is Clara's official monogram from Clara's brand assets repository, rasterized to 256×256.

## License

MIT
