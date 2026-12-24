# GoodSpace

Cursor plugin that connects agents to [GoodSpace](https://goodspace.ai/orbit) through GoodSpace's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find people to hire or sell to: candidates and people at companies in one search, mainly in India. Results never include contact details; an email, mobile or resume is revealed only after you agree to the credit price, using your company's GoodSpace credits. Hiring teams can also see their own job mandates and applicants.

## Install

Open Cursor Settings -> Plugins, search for GoodSpace, click Install, and complete the sign-in prompt. You can also run `/add-plugin goodspace`.

## MCP

```json
{
  "mcpServers": {
    "goodspace": {
      "type": "http",
      "url": "https://api.goodspace.ai/api/v1/mcp",
      "placement": "server"
    }
  }
}
```

GoodSpace supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own GoodSpace account.

## What agents can do

| Tool |
| --- |
| `whoami` |
| `get_credits` |
| `estimate_cost` |
| `list_mandates` |
| `get_applicants` |
| `lookup_master_data` |
| `search_candidates` |
| `search_people` |
| `find_similar_candidates` |
| `get_candidate` |
| `reveal_contact` |
| `reveal_person` |

## Docs

- Website: https://goodspace.ai/orbit
- MCP Server URL: `https://api.goodspace.ai/api/v1/mcp`

Logo is the GoodSpace logo from the vendor's plugin submission.

## License

MIT
