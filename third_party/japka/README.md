# Japka

Cursor plugin that connects agents to [Japka](https://japka-app.com) through Japka's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask Grok about your money in Japka, a simple expense and income tracker for iPhone and Android. Read-only: Grok can list and search transactions, total spending by category for any period, show upcoming bills, subscriptions and installments, and check progress on weekly, monthly and yearly spending goals. Totals are calculated by Japka, so they match the app. Shared feeds from a partner or family are included. Sign-in is OAuth; Japka can't add, change or delete anything. Requires Japka Premium.

## Install

Open Cursor Settings -> Plugins, search for **Japka**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin japka
```

## MCP

```json
{
  "mcpServers": {
    "japka": {
      "type": "http",
      "url": "https://japka-app.com/mcp"
    }
  }
}
```

Japka supports OAuth with dynamic client registration (read-only access), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_goals` | Check progress on your weekly, monthly, and yearly spending goals. |
| `list_transactions` | List and search your transactions. |
| `net_worth` | View your net worth. |
| `spending_summary` | Total your spending by category for any period. |
| `upcoming_payments` | View upcoming bills, subscriptions, and installments. |

## Docs

- Website: https://japka-app.com
- Docs: https://japka-app.com/guides/connect-grok
- MCP server: https://japka-app.com/mcp

Logo is the Japka logo provided by Japka.

## License

MIT
