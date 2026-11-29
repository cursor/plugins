# Runneth

Cursor plugin that connects agents to [Runneth](https://runneth.com), the marketing agent for paid-social teams built by [Motion](https://motionapp.com), through Runneth's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Runneth keeps a persistent memory of your brand (rules, past briefs, learnings), has your Meta and TikTok ad accounts and Motion's creative, competitor, and creator library connected, and runs in a dedicated environment for your organization. Through this plugin, an agent in Cursor hands a whole task to Runneth (for example "find what's working, flag ad fatigue, and brief five iterations") and gets finished work back: analysis, top-ad rankings, creator briefs, static ads, and reports returned as text, links, and files.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Runneth**.
3. Click **Install**, then complete the Motion/Runneth sign-in prompt and allow the connection.

Or run `/add-plugin runneth` in chat.

In Grok Bot, open **Settings → Plugins**, install **Runneth**, and complete the same sign-in.

## MCP

```json
{
  "mcpServers": {
    "runneth": {
      "type": "http",
      "url": "https://mcp.runneth.com",
      "placement": "server"
    }
  }
}
```

The server answers at the root path (`https://mcp.runneth.com`, not `/mcp`). Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Motion's authorization server at `projects.motionapp.com/api/auth`. Cursor registers itself and prompts for Motion/Runneth sign-in when the plugin connects, so there is no API key or client ID to configure. The server advertises the `openid`, `profile`, `email`, `offline_access`, `runneth:mcp`, `runneth:work`, and `runneth:write` scopes. Each user signs in as themselves, and every call runs with that person's permissions in their Runneth organization; there are no shared service accounts.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Runneth's registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

## Before you connect

You need a Runneth organization with your ad accounts connected. Runneth is in early access: organizations are set up by the Runneth team on a short setup call (a free 14-day trial, no card), not through self-serve signup. Book one at https://runneth.com/book-a-demo. If your team already has a Runneth organization, sign in with your Motion/Runneth login.

Runneth is built for brands and agencies running Meta or TikTok ads. Google and Apple Search Ads are not its core use, and it is not meant as a raw ads-data API; for plain lookups such as yesterday's spend, Motion's own data MCP is the better fit.

## What agents can do

The Runneth MCP exposes 5 tools. Rather than returning rows of data, `ask_runneth` hands a goal to Runneth, which plans and does the work with its own tools and returns the deliverable.

| Tool | What it does |
| --- | --- |
| `get_auth_context` | Lists the organizations the signed-in person can use |
| `ask_runneth` | Sends a request to Runneth; starts a conversation or continues one with a `conversationId` |
| `get_conversation` | Reads a conversation: status, reply text, links, files, and structured outputs |
| `list_conversations` | Lists the person's Runneth conversations |
| `stop_response` | Stops a running reply |

Typical asks: rank top-performing ads against the team's saved KPI and spend threshold, run ad-fatigue checks, compare this week with last by campaign or creative, draft creator briefs, produce static ad variations from real product photos, and build weekly creative reports. The hosted server is the source of truth for tool names and schemas; see [runneth.com/mcp](https://runneth.com/mcp) for the current list. Call `get_auth_context` as a read-only smoke test after connecting; then try "Ask Runneth what it knows about our brand and what it needs from me."

## Notes

- Delegation is asynchronous. `ask_runneth` returns a conversation id and link right away; have the agent poll `get_conversation` (about every 30 seconds) until the status is `completed`. Long replies and files come back in chunks, and structured outputs (`creative_collection`, `concept_collection`, `metric_snapshot`, `metric_series`) can be read as data.
- Pass an `idempotencyKey` (UUID) to `ask_runneth` so retries never double-submit, and a `conversationId` to continue the same piece of work.
- Requests can carry up to 100,000 characters of text and up to 10 attachments (5 MB total).
- Runneth is read-only by default: it reads ad data and recommends, and cannot launch, pause, or edit ads until an owner or admin turns on ad launching in Runneth's **Settings → Organization → Runneth Permissions** and picks the ad accounts it may publish to. If you want a person to approve every launch, leave ad launching off.
- Performance numbers come from Runneth's ad data layer (completed days only, no demographic breakdowns yet, no TikTok reach and frequency). Live numbers for today need Ads Manager or a raw ads API.
- Usage counts against your organization's monthly allowance; there is no per-call price.
- Every request and reply, including MCP ones, is kept as a Runneth conversation that members of your organization can open to see each tool step.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Runneth MCP overview: https://runneth.com/mcp (plain-text version: https://runneth.com/mcp.md)
- Pricing: https://runneth.com/pricing
- Security: https://runneth.com/security
- Motion privacy policy: https://motionapp.com/privacy
- Server URL: https://mcp.runneth.com

Logo is Runneth's official "r" mark, the same artwork as the favicon published on runneth.com.

## License

MIT
