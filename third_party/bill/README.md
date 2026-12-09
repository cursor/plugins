# BILL

Cursor plugin that connects agents to [BILL](https://www.bill.com) through BILL's remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Work with a BILL organization's accounts payable and receivable: bills, vendors, invoices, customers, and payments.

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
      "url": "https://gateway.preprod.bill.com/ai-mcp-server/v1"
    }
  }
}
```

Auth is OAuth with PKCE through BILL sign-in at `auth.cashview.com/oauth`, with the `openid` and `offline_access` scopes. `offline_access` is what makes BILL issue a refresh token. BILL identifies clients with Client ID Metadata Documents instead of dynamic client registration, so there is no client ID, secret, or API key to configure. Each person signs in to BILL, so tool calls run with that person's BILL access.

The server is the source of truth for tool names and schemas.

## Notes

- You need a BILL account. Sign up at https://www.bill.com.
- BILL moves real money. Review any tool call that creates, approves, or pays a bill before approving it in Cursor.

## Docs

- BILL: https://www.bill.com
- BILL OAuth: https://developer.bill.com/docs/oauth
- Server URL: https://gateway.preprod.bill.com/ai-mcp-server/v1

Logo is BILL's "b" mark, the 256×256 apple-touch icon published on bill.com.

## License

MIT
