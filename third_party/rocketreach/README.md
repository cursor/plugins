# RocketReach

Cursor plugin that connects agents to [RocketReach](https://rocketreach.co), the contact and company data platform, through RocketReach's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search people and companies by title, employer, seniority, industry, size, location, tech stack, and buyer signals; look up the exact values a search filter accepts; enrich a person, up to 100 people at once, or a company into verified emails, phone numbers, social profiles, and firmographics; verify whether an email address is deliverable; check your plan and credit balances; and report bad results or send feedback to RocketReach.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **RocketReach**.
3. Click **Install**, then complete the RocketReach sign-in prompt and approve access.

Or run `/add-plugin rocketreach` in chat.

In Grok Bot, open **Settings → Plugins**, install **RocketReach**, and complete the same RocketReach sign-in.

## MCP

```json
{
  "mcpServers": {
    "rocketreach": {
      "type": "http",
      "url": "https://mcp.rocketreach.co/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through RocketReach sign-in, with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for RocketReach sign-in when the plugin connects, and each user signs in with their own RocketReach account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a RocketReach account; a free plan works. Lookups and email verification spend the credits on that account, so check what your plan includes with the `account` tool.

## What agents can do

| Tool | Purpose | Credits |
| --- | --- | --- |
| `person_search` | Search people by title, employer, seniority, department, skills, education, location, healthcare fields, and buyer signals. Returns previews without contact info | None |
| `company_search` | Search companies by name, domain, industry, size, revenue, funding, location, tech stack, and buyer signals | None |
| `list_filter_values` | List the exact values a faceted search field accepts, such as industry, department, management level, or location | None |
| `person_lookup` | Verified emails, phone numbers, and profile for one person, by profile ID, email, LinkedIn URL, NPI number, or name plus employer. Adds them to My Contacts | 1 lookup credit, plus 1 `person_export` credit if your plan has them |
| `bulk_person_lookup` | Look up as many as 100 people in one call, with the same identifiers. Adds them to My Contacts | Each person charged like `person_lookup` |
| `check_person_status` | Check person lookups that came back pending, including every profile in a bulk batch | None |
| `company_lookup` | Full company details: description, industry, size, revenue, tech stack, and social links. Adds the company to My Companies | 1 `company_export` credit |
| `profile_company_lookup` | Look up a person and their current company in one call | 1 lookup credit and 1 `company_export` credit, plus 1 `person_export` credit if your plan has them |
| `email_verify` | Check whether an email address is valid, invalid, catchall, or unknown | 1 `email_verification` credit, refunded for unknown or malformed addresses |
| `account` | Your plan, credit balances, and API limits | None |
| `report_issue` | Report a result that looks empty, wrong, or stale to RocketReach | None |
| `send_feedback` | Send your feedback to RocketReach, only when you ask | None |
| `ping` | Check that the server is reachable | None |

RocketReach documents these 13 tools. The hosted server is the source of truth for tool names and schemas; see [RocketReach's MCP plugin repository](https://github.com/rocketreach/rocketreach-mcp-plugin) for the current list. Call `account` as a read-only smoke test after connecting; it costs nothing and returns your plan and credit balances.

## Notes

- `person_lookup`, `bulk_person_lookup`, `company_lookup`, `profile_company_lookup`, and `email_verify` spend credits. Depending on your auto-run settings, Cursor can run them without asking, so review those settings before a large lookup. Searches, `list_filter_values`, `check_person_status`, `account`, and `ping` are free.
- A person lookup can come back pending. The agent calls `check_person_status` with the returned profile IDs to get the finished result instead of looking the person up again.
- Use `list_filter_values` before filtering a search. A guessed value can quietly return fewer results or none.
- Results are personal data about real people. Anyone listed can remove their profile at https://rocketreach.co/remove-profile.
- Revoke access by disconnecting the plugin.

## Docs

- RocketReach MCP plugin repository: https://github.com/rocketreach/rocketreach-mcp-plugin
- RocketReach: https://rocketreach.co
- Server URL: https://mcp.rocketreach.co/mcp

Logo is the official logo published in RocketReach's `rocketreach/rocketreach-mcp-plugin` repository on GitHub (`assets/rocketreach-logomark.svg`).

## License

MIT
