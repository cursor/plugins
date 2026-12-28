# Surrounders

Cursor plugin that connects agents to [Surrounders](https://surrounders.com) through Surrounders's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find and book local services from independent Pros and local businesses: massage, cleaning, personal training, yoga, beauty and more. Ask in your own words with a service, a town, a day, a language or a budget, see prices and free times, and get a link to book on Surrounders. Every service is paid in person. Read-only, no sign-in.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Surrounders**.
3. Click **Install**.

Or run `/add-plugin surrounders` in chat.

## MCP

```json
{
  "mcpServers": {
    "surrounders": {
      "type": "http",
      "url": "https://surrounders.com/mcp"
    }
  }
}
```

Surrounders does not need a sign-in, client ID or API key. The tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Services | `search_services`, `get_service`, `get_free_times` |
| Businesses | `search_businesses` |
| Booking | `get_booking_link` |

## Docs

- Website: https://surrounders.com
- Server URL: https://surrounders.com/mcp

Logo is the Surrounders logo from the vendor's plugin submission.

## License

MIT
