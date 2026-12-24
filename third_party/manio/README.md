# Manio

Cursor plugin that connects agents to [Manio](https://manio.app/en/ai) through Manio's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read-only access to your Brazilian bank accounts, credit cards, investments and loans through Open Finance. Ask about spending by category or merchant, net worth across all your banks, and personal vs business (PJ) accounts. Sign-in uses OAuth: Manio never sees bank passwords, and no tool can move money.

## Install

In Cursor, open **Settings -> Plugins**, search for **Manio**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin manio`.

## MCP

```json
{
  "mcpServers": {
    "manio": {
      "type": "http",
      "url": "https://manio.app/api/ai/mcp"
    }
  }
}
```

Manio uses OAuth 2.1 with dynamic client registration and read-only `transactions:read` access, so there is no client ID or API key to configure. Each person signs in with their own Manio account.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Accounts and balances | List connected Brazilian bank accounts, credit cards, investments, and loans across personal and business (PJ) accounts, and check balances and net worth |
| Transactions | Read bank and credit card transactions filtered by period, amount, category, or merchant |
| Spending analysis | Summarize spending by category or merchant, track inflows and outflows over time, and spot recurring subscriptions |

## Docs

- Website: https://manio.app/en/ai
- MCP server URL: https://manio.app/api/ai/mcp

Logo is the Manio logo from the vendor's plugin submission.

## License

MIT
