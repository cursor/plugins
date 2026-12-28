# Admoji

Cursor plugin that connects agents to [Admoji](https://admoji.com) through Admoji's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build and manage Admoji campaigns and see how your payments are performing. Compare transactions and declines, review recurring billing, and preview campaign changes before saving them.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Admoji**.
3. Click **Install**, then complete the Admoji sign-in prompt.

Or run `/add-plugin admoji` in chat.

## MCP

```json
{
  "mcpServers": {
    "admoji": {
      "type": "http",
      "url": "https://connect.admoji.com/mcp"
    }
  }
}
```

Auth is OAuth through Admoji sign-in at `connect.admoji.com`. Admoji supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Admoji account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account and workspace | `get_my_account`, `get_my_permissions`, `switch_organization`, `get_today` |
| Payments reporting | `get_transaction_summary`, `get_decline_breakdown`, `get_recurring_cohorts` |
| Campaigns | `crm_campaign_get`, `crm_campaign_create`, `crm_campaign_update_settings`, `crm_campaign_set_product_groups` |

## Docs

- Website: https://admoji.com
- Server URL: https://connect.admoji.com/mcp

Logo is the Admoji logo from the vendor's plugin submission.

## License

MIT
