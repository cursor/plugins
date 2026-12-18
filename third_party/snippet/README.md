# Snippet

Cursor plugin that connects agents to [Snippet](https://usesnippet.app) through Snippet's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Snippet helps creators review brand deals, sponsorship rates, and brand email through their connected Snippet account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Snippet**.
3. Click **Install**, then complete the Snippet sign-in prompt.

Or run `/add-plugin snippet` in chat.

## MCP

```json
{
  "mcpServers": {
    "snippet": {
      "type": "http",
      "url": "https://usesnippet.app/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Snippet sign-in at `usesnippet.app`. Snippet supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Snippet account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `get_manager_briefing`, `list_deals`, `get_deal`, `search_inbox`, `get_inbox_thread`, `draft_reply`, `send_reply`, `search_deal_mentions`, `get_rate_card`, `estimate_market_sponsorship_rate`, `estimate_sponsorship_rate`, `find_brand_matches`, `draft_brand_pitch`, `review_brand_contract`, `get_work_log`, `answer_decision`, `check_sponsorship_disclosure`, `plan_pitch_followups`, `draft_brand_payment_reminder`, `find_brand_pr_contact`, `open_market_rate_card` |

## Docs

- Website: https://usesnippet.app
- Server URL: https://usesnippet.app/api/mcp

Logo is the Snippet logo from the vendor's plugin submission.

## License

MIT
