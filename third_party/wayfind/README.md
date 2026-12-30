# Wayfind

Cursor plugin that connects agents to [Wayfind](https://www.gowayfind.com) through Wayfind's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Wayfind is a Florida local guide. Ask what to do in a Florida city and get upcoming events, places ranked by the Wayfind Score (our own editorial rating), written local guides, and links for places to stay. Every result links to its Wayfind page. It is free, read only, and needs no account. It cannot book, buy, post or change anything. Some booking links are affiliate links and Wayfind may earn a commission, which never changes what is listed or its order.

## Install

Open Cursor Settings -> Plugins, search for **Wayfind**, and click **Install**. Or run:

```
/add-plugin wayfind
```

## MCP

```json
{
  "mcpServers": {
    "wayfind": {
      "type": "http",
      "url": "https://www.gowayfind.com/api/mcp?src=grok"
    }
  }
}
```

Wayfind is a public MCP server. No sign-in required.

## What agents can do

| Tool | Description |
| --- | --- |
| `find_events` | Find upcoming events in a Florida city for a day or date range. |
| `get_event_details` | Get an event's dates, venue, cost, parking, tips, ticket link, and nearby hotels. |
| `find_things_to_do` | Find ranked things to do in a Florida city or area, with optional date, category, or vibe filters. |
| `find_places` | Find top ranked places in a Florida city by category, such as restaurants or beaches, with booking links where available. |
| `get_place_details` | Get Wayfind's notes on a place, including why to go, a local tip, and when to visit. |
| `find_stays` | Get links to hotels and vacation homes in a Florida city for your dates. |
| `find_guides` | Find Wayfind's Florida guides by topic or city. |

## Docs

- Website: https://www.gowayfind.com
- MCP server: https://www.gowayfind.com/api/mcp?src=grok

Logo is the Wayfind logo provided by Wayfind.

## License

MIT
