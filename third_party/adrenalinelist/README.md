# Adrenaline List

Cursor plugin that connects agents to [Adrenaline List](https://www.adrenalinelist.com/docs/ai-assistants) through Adrenaline List's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search adrenaline adventures worldwide by country, type, intensity, month and duration. Sign in to keep your bucket list and done list. Catalogue tools work without an account. Bucket list tools use OAuth sign-in. No tool books or takes payment.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Adrenaline List**.
3. Click **Install**, then complete the Adrenaline List sign-in prompt to use the bucket list tools.

Or run `/add-plugin adrenalinelist` in chat.

## MCP

```json
{
  "mcpServers": {
    "adrenalinelist": {
      "type": "http",
      "url": "https://mcp.adrenalinelist.com/mcp"
    }
  }
}
```

Adrenaline List supports OAuth with dynamic client registration, so there is no client ID or API key to configure. The public read-only discovery tools work without an account. For the bucket list tools, each person signs in with their own Adrenaline List account.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_adventures` | Search published adrenaline activities on Adrenaline List by text, destination slug, category slug, adrenaline rating (1-10), months and maximum duration. Use list_search_options for valid slugs. |
| `get_adventure` | Get full public details for one published adventure by slug, including requirements, review summary and the operator contact shown on the public page. |
| `list_search_options` | List destination (country) and category slugs with published activity counts, for use with search_adventures. |
| `list_rankings` | Adrenaline List's own ranking lists, including most-adrenaline (Adrenaline Index 1-10, category estimate where unrated), best-value (USD per hour), top-rated (approved member reviews) and most-visited (page views, last 30 days). |
| `list_my_adventures` | List the signed-in member's own adventures on Adrenaline List: their bucket list and the adventures they have done, with slug, title, status, visibility, notes and completion date. Filter by status (done or bucket_list). |
| `mark_adventure` | Add a published adventure to the signed-in member's bucket list or mark it as done, by slug (from search_adventures). Optional notes, completed_at (for done) and visibility (public, profile_only or private). |
| `unmark_adventure` | Remove an adventure from the signed-in member's bucket list or done list, by slug, including one that is no longer published. Removing one that is on neither list changes nothing. Requires sign-in. |
| `get_my_stats` | The signed-in member's Adrenaline List stats: adventures done, bucket list size and countries visited, plus their profile URL when they have a public profile with a username. Requires sign-in. |

## Docs

- Website: https://www.adrenalinelist.com/docs/ai-assistants
- Server URL: https://mcp.adrenalinelist.com/mcp

Logo is the Adrenaline List logo from the vendor's plugin submission.

## License

MIT
