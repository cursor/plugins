# Y Combinator

Cursor plugin that connects agents to [Y Combinator](https://www.ycombinator.com) through Y Combinator's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

The official Y Combinator MCP server. Sign in with a YC account to search the YC company directory, Startup Library, blog, launches, meetups, and jobs. YC founders and eligible YC startup staff also unlock Bookface and YC Agent tools (founder directory, warm intros, hiring, and company tools), scoped to their account permissions.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Y Combinator**.
3. Click **Install**, then complete the sign-in prompt.

Or run `/add-plugin y-combinator` in chat.

## MCP

```json
{
  "mcpServers": {
    "y-combinator": {
      "type": "http",
      "url": "https://api.ycombinator.com/v1/mcp"
    }
  }
}
```

Y Combinator supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Y Combinator account.

## What agents can do

| Category | Tools |
| --- | --- |
| Search | `search.companies`, `search.meetups`, `search.startup_library`, `search.blog`, `search.launches`, `search.jobs` |
| Work at a Startup | `waas_candidate.search_jobs`, `waas_candidate.get_job`, `waas_candidate.company_jobs`, `waas_candidate.my_profile`, `waas_candidate.create_profile`, `waas_candidate.update_profile`, `waas_candidate.apply`, `waas_candidate.my_applications` |
| Applications & Startup School | `application.read_answers`, `application.status`, `application.paxel_status`, `startup_school.get_status` |
| Bookface Chat & Community | `chat.search_messages`, `chat.read_messages`, `community_events.resolve_place`, `deal.create`, `company.create_early_access_slide_draft` |
| Memory & Rendering | `memory.settings`, `memory.create`, `memory.get`, `memory.update`, `memory.archive`, `memory.list`, `render.embed`, `render.images`, `load_skill` |

## Docs

- Website: https://www.ycombinator.com
- Server URL: https://api.ycombinator.com/v1/mcp

Logo is the Y Combinator logo from the vendor's plugin submission.

## License

MIT
