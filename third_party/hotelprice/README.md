# HotelPrice

Cursor plugin that connects agents to [HotelPrice](https://www.hotelprice.com) through HotelPrice's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare indicative hotel prices for your whole stay, check property details and open HotelPrice with your dates and guests to confirm availability and book.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **HotelPrice**.
3. Click **Install**.

Or run `/add-plugin hotelprice` in chat.

## MCP

```json
{
  "mcpServers": {
    "hotelprice": {
      "type": "http",
      "url": "https://www.hotelprice.com/openai/mcp"
    }
  }
}
```

HotelPrice does not need a sign-in, client ID or API key. The tools are public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Destinations | `find_destinations` |
| Hotels | `search_hotels`, `get_hotel_details` |

## Docs

- Website: https://www.hotelprice.com
- Server URL: https://www.hotelprice.com/openai/mcp

Logo is the HotelPrice logo from the vendor's plugin submission.

## License

MIT
