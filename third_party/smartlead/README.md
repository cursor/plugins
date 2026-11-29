# Smartlead

Cursor plugin that connects agents to [Smartlead](https://smartlead.ai), the cold email outreach platform, through Smartlead's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create campaigns and write their email sequences, attach mailboxes and schedules, add and update leads, check mailbox health and domain deliverability, read and work Master Inbox replies, run Smart Delivery inbox placement tests, search Smart Prospect, and pull campaign, account, and mailbox analytics for the signed-in Smartlead account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Smartlead**.
3. Click **Install**, then complete the Smartlead sign-in prompt and approve the connection.

Or run `/add-plugin smartlead` in chat.

In Grok Bot, open **Settings → Plugins**, install **Smartlead**, and complete the same Smartlead sign-in.

## MCP

```json
{
  "mcpServers": {
    "smartlead": {
      "type": "http",
      "url": "https://mcp.smartlead.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration. Discovery is at `mcp.smartlead.ai/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`; sign-in is on `app.smartlead.ai` and registration and tokens are on `server.smartlead.ai`. Cursor registers itself and prompts for Smartlead sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Smartlead account, and the connection has the same access as that account's API key.

When you approve the connection, Smartlead creates an API key named `MCP: <app name> (...)` on your account. It is listed in **Settings → API Keys** with your other keys; delete it there to disconnect the app.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Smartlead's registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

Smartlead also accepts a Smartlead API key as `Authorization: Bearer <key>` for clients that cannot do OAuth. Cursor supports OAuth, so you do not need an API key.

## Before you connect

You need a Smartlead account on a paid plan. Tool calls go through the Smartlead API with your account's permissions and count toward its API rate limit (200 requests per minute by default). Smart Prospect and Smart Delivery tools need those products on your plan and spend their credits; Smart Delivery is for the main account only, not agency client keys.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Campaigns | List and read campaigns; create a campaign, save its email sequence, attach or remove mailboxes, set the schedule and settings, assign team members, start, pause, or stop it, and delete it |
| Leads | Add up to 1,000 leads per call, look up leads by email, list and export campaign leads, update a lead's category or details, pause or resume leads, unsubscribe leads, manage lead lists and the domain block list |
| Analytics | Campaign, sequence, variant, lead, mailbox, and client statistics; day-wise and date-range stats; reply and category breakdowns; mailbox and domain health metrics |
| Email accounts | List mailboxes and their details, update settings and warmup, read warmup stats, tag mailboxes, reconnect failed accounts, fetch messages |
| Master Inbox | Fetch replies, unread, assigned, important, snoozed, scheduled, archived, and custom-view emails; mark read, set reminders, add notes and tasks, update categories and revenue, assign team members, reply to or forward a thread, push a lead to a subsequence |
| Diagnostics | Check why a campaign is not sending, debug a mailbox, investigate a lead, check domain deliverability (MX/SPF/DKIM/DMARC and blocklists), audit sending volume, bounce rate, signatures, and copy |
| Smart Delivery | List tests, runs, reports, seeds, and email traces; create, update, pause, resume, stop, or delete inbox placement tests; manage test folders |
| Smart Prospect | Search the contact database with filters and autocomplete, save and list searches, reveal or find emails, read fetched contacts and credit usage |
| Webhooks & clients | Read, save, delete, and retrigger campaign webhooks; list agency clients |

Smartlead lists 182 tools on `/mcp` at the time of writing, grouped into toolsets (`campaigns`, `sequences`, `leads`, `inbox`, `email_accounts`, `analytics`, `webhooks`, `clients`, `prospect`, `delivery`, `diagnostics`). The hosted server is the source of truth for tool names and schemas; see [MCP Tools](https://api.smartlead.ai/mcp/tools) for the current list and what each tool changes. Ask for your campaigns as a read-only smoke test after connecting; it calls `get_campaigns`.

## Notes

- Every tool carries MCP annotations (`readOnlyHint`, `destructiveHint`, `openWorldHint`). Tools that send email to real people include replying to or forwarding a Master Inbox thread, pushing a lead to a subsequence, resuming a paused lead, adding leads to a running campaign, and `update_campaign_status` with `START`. Confirm recipients, sequence, and mailboxes before approving.
- `START` only checks that a schedule exists; a campaign with no sequence, mailboxes, or leads starts and sends nothing. Have the agent check `get_campaign_sequences`, `get_campaign_email_accounts`, and `get_campaign_leads` first.
- `save_campaign_sequences` is a full replace: steps left out of the call are deleted.
- `sd_create_test` and `sd_resume_test` send real test emails and use Smart Delivery run credits. `sp_fetch_contacts` and `sp_find_emails` spend Smart Prospect credits; `sp_search_contacts` is free. On `NO_CREDITS`, `DAILY_LIMIT_REACHED`, or HTTP 402 the agent should stop and tell you.
- Tools that take passwords (adding SMTP or OAuth mailboxes, creating clients) and the client API key tools are not offered on `/mcp`; do those in the Smartlead app. Secrets are stripped from every tool result, and webhook URLs are masked.
- By default all 182 tools are listed, which uses a lot of context. Smartlead supports `?toolsets=campaigns,sequences,leads` on the server URL to list only the groups you need; the four core tools (`get_campaigns`, `get_campaign_by_id`, `get_email_accounts`, `get_lead_by_email`) are always listed and every tool stays callable by name.
- Revoke access by disconnecting the plugin in Cursor or deleting the `MCP: …` API key in Smartlead.

## Docs

- Smartlead MCP server: https://api.smartlead.ai/mcp/overview
- Set up your AI app: https://api.smartlead.ai/mcp/setup
- MCP tools: https://api.smartlead.ai/mcp/tools
- Smartlead API reference: https://api.smartlead.ai/reference
- Server URL: https://mcp.smartlead.ai/mcp

Logo is Smartlead's official megaphone app icon, the PWA icon published on app.smartlead.ai.

## License

MIT
