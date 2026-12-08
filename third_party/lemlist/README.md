# lemlist

Cursor plugin that connects agents to [lemlist](https://lemlist.com), the sales engagement platform for multichannel outreach, through lemlist's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create outreach campaigns across email, LinkedIn, calls, WhatsApp, and SMS; build, preview, and validate sequences; search lemlist's B2B database and add, import, update, and enrich leads; manage CRM contacts, companies, lists, and views; read and reply to inbox conversations; pull campaign, account, and call stats; and audit sending domains, DNS records, and mailboxes in the signed-in lemlist workspace.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **lemlist**.
3. Click **Install**, then complete the lemlist sign-in prompt, select the team to connect, and authorize access.

Or run `/add-plugin lemlist` in chat.

## MCP

```json
{
  "mcpServers": {
    "lemlist": {
      "type": "http",
      "url": "https://app.lemlist.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against lemlist's authorization server at `app.lemlist.com`; the sign-in and consent page is on `app.lemlist.com`. Cursor registers itself and prompts for lemlist sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the `full_access` scope. Each user signs in with their own lemlist account and picks one team on the consent page; the connection has that user's access in that team. Access tokens last about an hour and refresh tokens about 30 days, both renewed automatically.

The server also accepts a lemlist API key in an `X-API-Key` header, but this plugin uses OAuth; configure the key yourself in `mcp.json` only if your environment cannot complete a browser sign-in.

## Before you connect

You need a lemlist account with access to the team you want to connect. What the agent can read and change follows your lemlist user's role in that team, and some tools depend on your plan and setup: enrichment spends lemlist credits, LinkedIn enrichment needs a LinkedIn account connected through the lemlist Chrome extension, CRM sync tools need a CRM connected to the team, and campaigns send from the mailboxes and channels connected to your account.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Campaigns & sequences | List campaigns and read their details and sequence; preview an email step for a lead; validate a campaign; create campaigns; add, edit, and delete sequence steps; set the sender; start, pause, and archive campaigns |
| Leads & sourcing | Search lemlist's B2B database by title, company, location, industry, funding stage, headcount, and hiring signals; search a campaign's leads; get, add, import, update, and delete leads; push a lead to CRM contacts |
| Enrichment | Find and verify emails, find phone numbers, run LinkedIn enrichment, enrich a lead or a list, and read bulk enrichment results (all spend credits) |
| CRM | Search and read contacts and companies; create and update contacts and companies; create contact lists and add contacts to them; manage unsubscribes; search, link, or create records in a connected CRM; list, create, edit, duplicate, and delete saved views |
| Inbox & messaging | List inbox conversations with filters, read a conversation thread, and send a message or reply |
| Analytics & reporting | Campaign stats (opens, clicks, replies, bounces, unsubscribes), consolidated reports across campaigns, account stats, call activities and call details, and pending tasks |
| Deliverability & infrastructure | Check domain health (SPF, DKIM, DMARC), read DNS records, list and search domains, list and test mailboxes, estimate infrastructure needs, configure DNS, purchase domains, provision and update mailboxes, and connect email accounts |
| Account & automation | Team info, account overview, users, settings, webhooks (list, create, delete), help center search, persistent memory for ICP and preferences, and a generic `call_api` tool for lemlist API endpoints without a dedicated tool |

lemlist documents these tools across eight capability areas at the time of writing. The hosted server is the source of truth for tool names and schemas; see [lemlist MCP: full tools reference](https://help.lemlist.com/en/articles/15565943-lemlist-mcp-full-tools-reference) for the current list. Call the list-campaigns tool as a read-only smoke test after connecting.

## Notes

- Tools that send messages, start campaigns, delete records, change campaigns, or spend credits are flagged by lemlist to ask for your confirmation before running; read-only tools run directly. Review recipients, steps, sender, and schedule before approving a campaign start, and remember that sent messages cannot be unsent.
- Enrichment tools (find email, verify email, find phone, LinkedIn enrichment, enrich lead or list) spend lemlist credits; the amount depends on the enrichment type and plan.
- Purchasing domains and provisioning mailboxes through the deliverability tools create paid resources on your lemlist account.
- `call_api` reaches lemlist API endpoints that have no dedicated tool; read requests run immediately and write requests ask for confirmation.
- To expose a smaller tool set, append `?bucket=` to the server URL in your own `mcp.json` with one or more of `core`, `builder`, `prospecting`, `crm`, `engagement`, `deliverability`, or `insights`. This narrows what the server advertises, not what the signed-in user can reach through `call_api`.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- MCP server setup: https://developer.lemlist.com/mcp/setup
- Set up the lemlist MCP server in your LLM client: https://help.lemlist.com/en/articles/13728466-set-up-the-lemlist-mcp-server-in-your-llm-client-oauth-or-api-key
- Full tools reference: https://help.lemlist.com/en/articles/15565943-lemlist-mcp-full-tools-reference
- lemlist API reference: https://developer.lemlist.com
- Server URL: https://app.lemlist.com/mcp

Logo is lemlist's official app mark, published on app.lemlist.com.

## License

MIT
