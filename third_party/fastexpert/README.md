# FastExpert

Cursor plugin that connects agents to [FastExpert](https://www.fastexpert.com) through FastExpert's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

FastExpert helps home buyers and sellers find the right real estate agent and explore homes across the United States. Ask in plain words to:

- Find and compare top-rated agents by city, ZIP, specialty, language or name, ranked by FastExpert ranking, sales, experience or reviews
- See an agent's full profile: rating and reviews, recent sales, service areas, languages and experience
- Search homes for sale by price, beds, baths and property type, and open a home's photos, price history and nearby schools

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **FastExpert**.
3. Click **Install**.

Or run `/add-plugin fastexpert` in chat.

## MCP

```json
{
  "mcpServers": {
    "fastexpert": {
      "type": "http",
      "url": "https://feai-services-api.fastexpert.com/mcp/user"
    }
  }
}
```

The FastExpert server is public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Category | Tools |
| --- | --- |
| Agents | `search_agents`, `get_agent_details` |
| Homes | `search_properties`, `get_property_details` |
| Market data | `get_market_data` |
| Help | `search_company_knowledge` |

## Docs

- Website: https://www.fastexpert.com
- Server URL: https://feai-services-api.fastexpert.com/mcp/user

Logo is the FastExpert logo from the vendor's plugin submission.

## License

MIT
