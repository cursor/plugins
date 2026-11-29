# Clutch

Cursor plugin that connects agents to [Clutch](https://clutch.co), the B2B ratings and reviews platform, through Clutch's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find and compare service providers — agencies, consultants, contractors, and vendors — from Clutch's directory of verified client reviews, which covers 300,000+ providers across 1,900+ service categories in 150+ countries. Describe a project in plain language and get a ranked shortlist, read a provider's profile and reviews, and browse fixed-price service packages.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Clutch**.
3. Click **Install**.

Or run `/add-plugin clutch` in chat.

## MCP

```json
{
  "mcpServers": {
    "clutch": {
      "type": "http",
      "url": "https://bot.clutch.co/mcp"
    }
  }
}
```

No authentication is needed for the read-only tools. The server answers `initialize` and `tools/list` anonymously, and provider lookups, reviews, recommendations, and service packages all work without an account. The one write tool, `send_message_to_provider`, requires a Clutch login (see Notes).

## What agents can do

| Area | Tools | Access |
| --- | --- | --- |
| Find providers | `recommend_service_providers` — ranked providers matching a service type plus optional industry, focus areas (technologies/specialties), location, client budget, hourly rate, company size, client type, and minimum review count; top 20 results per query | Read |
| Provider profile | `get_provider_info` — rating, review counts, locations, description, pricing, Clutch Guarantee status, and Clutch certification level for a named company | Read |
| Reviews | `get_service_provider_reviews` — detailed client reviews for a provider (project, pricing, scope, feedback, ratings), optionally filtered by service, paginated | Read |
| Service packages | `get_service_packages` — fixed-price, fixed-scope packages for a service type, optionally filtered by budget and location | Read |
| Contact providers | `send_message_to_provider` — send one message (quote request, project discussion, partnership, job inquiry) to one or more providers by id | Write, Clutch login required |

The server listed 5 tools at the time of writing. The hosted runtime is the source of truth for tool names and schemas.

## Notes

- Clutch profile data is not part of the model's general knowledge. The server instructs agents to call `get_provider_info` even for companies they already know.
- `recommend_service_providers` returns at most the top 20 providers for a query; `offset`/`limit` past that point return nothing.
- `send_message_to_provider` sends a real message to real companies and cannot be recalled. The server tells agents to show the recipients and full message text and wait for explicit confirmation before calling it; review both before approving.
- Messaging needs a Clutch account. Unauthenticated calls to `send_message_to_provider` return `401` with OAuth protected-resource metadata (`https://bot.clutch.co/.well-known/oauth-protected-resource/mcp`, authorization server `https://account.clutch.co`, PKCE S256, dynamic client registration). At the time of writing, registration accepted `http://localhost` and `https://` redirect URIs but rejected Cursor's `cursor://` callback, so the sign-in may not complete from Cursor desktop; the read-only tools are unaffected.

## Docs

- Clutch: https://clutch.co
- Server URL: https://bot.clutch.co/mcp

Logo is Clutch's official "C" mark, from the favicon served by bot.clutch.co.

## License

MIT
