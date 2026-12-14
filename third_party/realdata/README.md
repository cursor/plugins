# Real Data

Cursor plugin that connects agents to [Real Data](https://realdatahq.com) through Real Data's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server for its Tech Stack API.

Look up the tech stack of any domain from its home page and DNS records, list companies that use a given tool, and track when sites add or drop a technology.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Real Data**.
3. Click **Install**, then set your Real Data API key (below).

Or run `/add-plugin realdata` in chat.

## MCP

```json
{
  "mcpServers": {
    "realdata": {
      "type": "http",
      "url": "https://realdatahq.com/mcp",
      "headers": {
        "x-api-key": "${REALDATA_API_KEY}"
      }
    }
  }
}
```

Auth is a Real Data **API key** (starts with `rd_`) sent in an `x-api-key` header. Keys come with a lookup pack at https://realdatahq.com/tech-stack-api#packs. Set the key in **Dashboard → Plugins → Configure**. Do not commit the key.

## Before you connect

You need a paid API key. Packs are 1,000 lookups for $3, 10,000 for $15, or 50,000 for $60, and lookups do not expire. The server answers `initialize` and `tools/list` without a key, but data tools return `missing_api_key` until one is set.

## What agents can do

| Tool | What it does | Cost |
| --- | --- | --- |
| `tech_stack_lookup` | Technologies on a domain with dates and evidence, DNS verified SaaS, and email setup (SPF, DMARC, mail provider) | 1 lookup per domain |
| `companies_using` | Domains that use a given technology, best ranked first (limit 1 to 5,000) | 1 lookup per returned row |
| `stack_changes` | Technologies added or removed, by technology or by domain, with optional date range | 10 lookups per returned row |
| `key_balance` | Used, limit, and remaining lookups, plus the private key dashboard link | Not counted |
| `buy_lookups` | A Stripe Checkout link for a pack, for a person to pay | Not counted |

The server also lists tools for Real Data Leads, a separate product. The hosted server is the source of truth for tool names and schemas.

## Notes

- Tool calls use the lookups on the key. Results are cached per domain for 7 days, and a cached lookup still counts.
- A fresh check loads the home page plus DNS (no full browser) and takes about 2 to 4 seconds; cached answers come back in under half a second.
- Keys allow about one request per second.
- `buy_lookups` only returns a checkout link. A person completes the payment; the agent never pays.
- Real Data maintains this MCP server. It is listed in the official MCP Registry as `com.realdatahq/tech-stack`.

## Docs

- MCP server: https://realdatahq.com/docs/tech-stack-api#mcp
- Tech Stack API docs: https://realdatahq.com/docs/tech-stack-api
- Lookup packs and keys: https://realdatahq.com/tech-stack-api#packs
- Glama listing: https://glama.ai/mcp/connectors/com.realdatahq/tech-stack
- Server URL: https://realdatahq.com/mcp

Logo is Real Data's official mark from realdatahq.com, resized to 256×256.

## License

MIT
