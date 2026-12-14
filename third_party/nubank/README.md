# Nubank (Nu Pagamentos S.A.)

Cursor plugin that connects agents to [Nubank](https://nubank.com.br/) through Nubank's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Nubank for Agents lets eligible Nubank customers in Brazil ask about their account and credit card activity and request supervised Pix payments. Customers review and approve each payment in the Nubank app. The connector cannot authorize or execute a transfer.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Nubank**.
3. Click **Install**, then complete the Nubank sign-in prompt.

Or run `/add-plugin nubank` in chat.

## MCP

```json
{
  "mcpServers": {
    "nubank": {
      "type": "http",
      "url": "https://mcp.nubank.com.br/mcp"
    }
  }
}
```

Nubank supports OAuth 2.1 with PKCE and dynamic client registration, so there is no client ID or API key to configure. Each person signs in and authorizes the connection in the Nubank app with their own Nubank account.

## What agents can do

Nubank's server lists its tools only after sign-in, and Nubank has not published the tool names. Nubank describes what a connected agent can do:

| Category | What agents can do |
| --- | --- |
| Account | Ask about account activity, such as balances, money coming in and going out, and whether a Pix payment was received |
| Credit card | Ask about credit card activity, such as statements, purchases and limits |
| Pix payments | Request supervised Pix payments for online purchases with participating merchants. Customers review and approve each payment in the Nubank app. The connector cannot authorize or execute a transfer. |

Source: [Nubank newsroom announcement](https://nu.com/en/newsroom/company/nubank-customers-can-now-use-ai-agents-to-check-their-accounts-and-prepare-online-payments) and [Nubank for AIs](https://nu-mcp.nubank.com.br/?lang=en).

## Docs

- Website: https://nubank.com.br/
- Nubank for AIs: https://nu-mcp.nubank.com.br/?lang=en
- Connection guide: https://nu-mcp.nubank.com.br/agents.en.md
- Server URL: https://mcp.nubank.com.br/mcp

Logo is the official Nubank logo from Nubank's verified GitHub organization (https://github.com/nubank).

## License

MIT
