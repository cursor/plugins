# Oslo Explore

Cursor plugin that connects agents to [Oslo Explore](https://osloexplore.com) through Oslo Explore's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Oslo Explore answers where to eat and what to do in Oslo, Norway, from a map and guides picked by hand by a local team. Travellers can ask by dish, area, price, month, weather or dates, or for places close to a sight, and get a short list with the reason for each pick and a link. It also covers events, hosted classes, free self-guided walks, airport transfers and day trips. Places marked as closed are left out. It covers the Oslo area only, is read-only and needs no account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Oslo Explore**.
3. Click **Install**.

Or run `/add-plugin oslo-explore` in chat.

## MCP

```json
{
  "mcpServers": {
    "oslo-explore": {
      "type": "http",
      "url": "https://osloexplore.com/api/mcp"
    }
  }
}
```

Oslo Explore is a public read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `find_oslo_places_to_eat` | Use this when someone wants to know where to eat or drink in Oslo, Norway, also as one stop on a longer Norway trip: restaurants, cafes, coffee, bakeries, brunch, lunch, dinner, bars, or a certain dish. |
| `get_oslo_place` | Use this when someone asks about one named restaurant, cafe, bar, museum, sight or shop in Oslo, Norway. Returns the full description, website, directions, what is within walking distance and guides that mention it. |
| `find_oslo_things_to_do` | Use this when someone wants to know what to do, see or visit in Oslo, Norway, also as the first days or one stop of a longer Norway trip: sights, museums, walks, saunas, swimming, the fjord and islands, and free activities. |
| `search_oslo_guides` | Use this when someone planning a trip to Norway has a practical question that Oslo is part of, such as getting in from the airport, the Oslo Pass, public transport, what is open on Sundays, or when to visit. |
| `get_oslo_guide` | Use this when an answer needs the details of one Oslo Explore guide, such as prices, times, what to order or the order of an itinerary. Returns the full text with its sources and the date it was last updated. |
| `find_oslo_events_and_classes` | Use this when someone has travel dates and asks what is on in Oslo, Norway: festivals, concerts, sports, fairs, exhibitions, or a cooking class or tasting to join. Returns events between two dates. |

## Docs

- Website: https://osloexplore.com
- Server URL: https://osloexplore.com/api/mcp

Logo is the Oslo Explore logo from the vendor's plugin submission.

## License

MIT
