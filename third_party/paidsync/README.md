# PaidSync.ai

Cursor plugin that connects agents to [PaidSync.ai](https://paidsync.ai), an AI agent for paid ads, through PaidSync.ai's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect ad, analytics, and Merchant Center accounts and choose the active account on each; run account audits and read account summaries, campaign, keyword, and search terms performance, and wasted spend reports; build or change campaigns on Google Ads, Meta, LinkedIn, TikTok, Microsoft Ads, and ChatGPT Ads, and manage the campaigns you already run on Snapchat, Reddit, Pinterest, and X; configure GA4, Google Tag Manager, and Merchant Center and read Search Console data; and save and rerun multi-step workflows, all from one connection.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **PaidSync.ai**.
3. Click **Install**, then complete the PaidSync.ai sign-in prompt and approve access.

Or run `/add-plugin paidsync` in chat.

In Grok Bot, open **Settings → Plugins**, install **PaidSync.ai**, and complete the same PaidSync.ai sign-in.

## MCP

```json
{
  "mcpServers": {
    "paidsync": {
      "type": "http",
      "url": "https://mcp.paidsync.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with dynamic client registration through PaidSync.ai sign-in. Cursor prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own PaidSync.ai account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a PaidSync.ai account. Signing in with Google creates one; for email and password, sign up at https://paidsync.ai/signup first. PaidSync is free to start with 15 tool calls a month; see [pricing](https://paidsync.ai/pricing) for more. After connecting, ask the agent to connect each ad platform (for example "Connect my Google Ads"). It replies with a link to that platform's own sign-in screen. Merchant Center, GA4, and Search Console share one Google sign-in.

## What agents can do

| Area | Tools |
| --- | --- |
| Catalog, dispatch, and workflows | `paidsync_context`, `paidsync_tool_detail`, `paidsync_exec`, `paidsync_recent_runs`, `paidsync_workflows_list`, `paidsync_workflows_describe`, `paidsync_workflows_save`, `paidsync_workflows_run`, `paidsync_workflows_delete` |
| Connect platforms | `connect_google_ads`, `connect_facebook_ads`, `connect_linkedin_ads`, `connect_tiktok_ads`, `connect_microsoft_ads`, `connect_openai_ads`, `connect_snapchat_ads`, `connect_reddit_ads`, `connect_pinterest_ads`, `connect_ga4`, `connect_gtm`, `connect_google_search_console`, `connect_merchant_center` |
| Active accounts | `set_active_account`, `clear_active_account`, `set_fb_ad_account`, `set_linkedin_ad_account`, `set_active_tiktok_advertiser`, `set_active_microsoft_account`, `set_active_openai_account`, `set_active_snapchat_account`, `set_active_reddit_account`, `set_active_pinterest_account`, `set_active_merchant_account` |
| Reports and audits | `get_account_summary`, `get_campaign_performance`, `get_keyword_performance`, `get_search_terms_report`, `get_wasted_spend_report`, `run_account_audit` |

PaidSync listed these 39 tools at the time of writing. They are the starter set: PaidSync counts 630+ tools across its platforms, reached through `paidsync_context` (the live catalog), `paidsync_read`, and the other dispatch meta-tools. The hosted server is the source of truth for tool names and schemas; see [PaidSync's MCP server repository](https://github.com/PaidSync/paidsync-mcp) for the current list. Call `paidsync_context` as a read-only smoke test after connecting.

## Notes

- Depth differs by platform. PaidSync builds new campaigns on Google Ads (including manager accounts), Meta, LinkedIn, TikTok, Microsoft Ads (Search and Performance Max), and ChatGPT Ads; on Snapchat, Reddit, Pinterest, and X it manages the campaigns you already run. Search Console is read-only.
- The `connect_*` tools return a link to each platform's own sign-in screen, and the `set_active_*` tools pick which account later calls use. When more than one account could be meant, the agent should ask which one.
- Most campaign create and update tools return a preview first (`dry_run`) and change nothing until a second, explicit call. Some Google Analytics, Tag Manager, and upload tools have no dry run and apply on the first call.
- On the campaign tools, pauses, enables, removals, and budget changes refuse to run without `confirm_destructive`. Review each one before approving it in Cursor.
- New Google Ads and Meta campaigns start paused, and new LinkedIn campaigns start as drafts, unless you ask for them live.
- Tag Manager changes are published only when you confirm.
- PaidSync changes campaign settings only. It never moves money; billing stays between you and each ad platform.
- Approval cards and Undo live in the PaidSync web workspace. Over MCP, the approval step is Cursor's own prompt.
- PaidSync stores platform tokens encrypted (AES-256-GCM) in Google Cloud in the United States and deletes them when you disconnect a platform.
- Revoke access by disconnecting the plugin.

## Docs

- PaidSync docs: https://paidsync.ai/docs
- PaidSync MCP server: https://github.com/PaidSync/paidsync-mcp
- Connect your ads to Cursor: https://paidsync.ai/connect/ads-to-cursor
- PaidSync pricing: https://paidsync.ai/pricing
- Server URL: https://mcp.paidsync.ai/mcp

Logo is PaidSync.ai's official site icon, published at https://paidsync.ai/assets/home/brand/favicon-192.png.

## License

MIT
