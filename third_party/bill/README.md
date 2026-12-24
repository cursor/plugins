# BILL

Cursor plugin that connects agents to [BILL](https://www.bill.com) through BILL's remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Get visibility into a BILL organization’s payables, receivables, and spend. Search bills, payments, invoices, and card transactions, and summarize what’s due, outstanding, or trending.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **BILL**.
3. Click **Install**, then complete the BILL sign-in prompt.

Or run `/add-plugin bill` in chat.

## MCP

```json
{
  "mcpServers": {
    "bill": {
      "type": "http",
      "url": "https://gateway.prod.bill.com/ai-mcp-server/v1"
    }
  }
}
```

Auth is OAuth with PKCE through BILL sign-in at `auth.cashview.com/oauth`, with the `openid` and `offline_access` scopes. `offline_access` is what makes BILL issue a refresh token. BILL identifies clients with Client ID Metadata Documents instead of dynamic client registration, so there is no client ID, secret, or API key to configure. Each person signs in to BILL, so tool calls run with that person's BILL access.

The server is the source of truth for tool names and schemas.

## Notes

- You need a BILL account. Sign up at https://www.bill.com.
- Access is read-only. Tool calls run as the signed-in user, with the same data and permissions they have in BILL.

## Docs

- BILL: https://www.bill.com
- BILL OAuth: https://developer.bill.com/docs/oauth
- Server URL: https://gateway.prod.bill.com/ai-mcp-server/v1

Logo is BILL's "bill" wordmark, a 512×512 PNG provided by BILL.

## License

MIT
