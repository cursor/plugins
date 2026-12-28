# Wander.com

Cursor plugin that connects agents to [Wander.com](https://www.wander.com) through Wander.com's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search vacation homes on Wander, check availability, and estimate the price of a stay. Booking and payment happen on wander.com.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Wander.com** and click Install.

Or run `/add-plugin wander`.

## MCP

```json
{
  "mcpServers": {
    "wander": {
      "type": "http",
      "url": "https://mcp.wander.com/mcp/grok"
    }
  }
}
```

Wander.com's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Search | Find homes on wander.com for a place, dates, party size, pets and bedrooms. | `search_listings` |
| Listings | Read details for one home, see which nights it can be booked, and estimate the checkout price for a stay. | `get_listing_details`, `get_listing_availability`, `get_quote` |

## Docs

- Website: https://www.wander.com
- Server URL: https://mcp.wander.com/mcp/grok

Logo is the Wander.com logo from the vendor's plugin submission.

## License

MIT
