# TRADIC

Cursor plugin that connects agents to [TRADIC](https://tradicapp.com) through TRADIC's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

TRADIC is software for self-configured crypto trading bots on the user's own broker account. With this plugin the assistant can read the user's bots, activity and invoices, run backtests and prepare bot drafts (create, change, start, stop, delete). Nothing happens from a draft alone: the user opens it in TRADIC, sees every value and confirms it there. The plugin cannot place orders, move funds, change payment data or access API keys. TRADIC gives no investment advice.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **TRADIC**.
3. Click **Install**, then complete the TRADIC sign-in prompt.

Or run `/add-plugin tradic` in chat.

## MCP

```json
{
  "mcpServers": {
    "tradic": {
      "type": "http",
      "url": "https://app.tradicapp.com/mcp-grok"
    }
  }
}
```

TRADIC supports dynamic client registration with OAuth 2.1, so there is no client ID or API key to configure. Each person signs in with their own TRADIC account.

## What agents can do

| Category | Tools |
| --- | --- |
| Bots & Backtesting | `list_my_bots`, `get_my_bot`, `get_my_bot_activity`, `explain_bot_settings`, `get_bot_draft`, `prepare_new_bot`, `prepare_bot_change`, `prepare_bot_action`, `run_backtest`, `get_backtest_result` |
| Account, Billing & Preferences | `get_my_account`, `get_my_ai_access`, `get_my_billing`, `set_display_currency`, `set_info_emails`, `set_language` |
| Brokers, Info & Support | `list_supported_brokers`, `get_tradic_overview`, `get_tradic_pricing`, `get_tradic_links`, `search_tradic_help`, `send_support_request` |

## Docs

- Website: https://tradicapp.com
- MCP server: https://app.tradicapp.com/mcp-grok

Logo is the TRADIC logo from the vendor's plugin submission.

## License

MIT
