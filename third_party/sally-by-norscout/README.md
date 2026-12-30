# Sally by NorScout

Cursor plugin that connects agents to [Sally by NorScout](https://sally.norscout.com) through Sally by NorScout's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Sally is an AI sales assistant for people who sell to companies in the Nordics. Ask who to contact today and why, and she answers from your own leads: what happened, when, and why it matters for what you sell. Search companies in Norway, Sweden, Denmark and Finland by industry, place or size, add them to your leads, get a brief before a call, and have the first email drafted in your voice. She never sends email: you review and send the draft from Sally. Buying signals and people cover Norway only. Needs a Sally account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Sally by NorScout**.
3. Click **Install**, then complete the Sally by NorScout sign-in prompt.

Or run `/add-plugin sally-by-norscout` in chat.

## MCP

```json
{
  "mcpServers": {
    "sally-by-norscout": {
      "type": "http",
      "url": "https://sally.norscout.com/mcp"
    }
  }
}
```

Sally by NorScout supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own Sally by NorScout account.

## What agents can do

| Category | Tools |
| --- | --- |
| Leads | `top_leads`, `list_leads`, `get_lead`, `lead_brief`, `add_to_leads` |
| Companies | `search_companies` |
| Email drafts | `write_email_draft` |
| Sales and usage | `sales_overview`, `get_usage` |

## Docs

- Website: https://sally.norscout.com
- Server URL: https://sally.norscout.com/mcp

Logo is the Sally by NorScout logo from the vendor's plugin submission.

## License

MIT
