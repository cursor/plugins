# Desert Luxury Estates

Cursor plugin that connects agents to [Desert Luxury Estates](https://www.desertluxuryestates.com) through Desert Luxury Estates's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find live availability and all-inclusive prices for luxury vacation homes with private pools in Palm Springs, Palm Desert, Rancho Mirage, Indian Wells and La Quinta, direct from Desert Luxury Estates. Search homes by dates, guests, city, bedrooms or pets, see home details, amenities and photos, and get an itemized quote for one home and dates with a link to book direct. Read-only, no sign-in.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Desert Luxury Estates** and click Install.

Or run `/add-plugin desert-luxury-estates`.

## MCP

```json
{
  "mcpServers": {
    "desert-luxury-estates": {
      "type": "http",
      "url": "https://api.desertluxuryestates.com/mcp"
    }
  }
}
```

Desert Luxury Estates's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Homes | List the vacation homes and read details for one home. | `list_homes`, `get_home` |
| Stays | Find homes free for given dates and get an itemized price for one home with a link to book. | `search_homes`, `get_quote` |

## Docs

- Website: https://www.desertluxuryestates.com
- Server URL: https://api.desertluxuryestates.com/mcp

Logo is the Desert Luxury Estates logo from the vendor's plugin submission.

## License

MIT
