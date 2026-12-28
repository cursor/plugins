# DEWA

Cursor plugin that connects agents to [DEWA](https://www.dewa.gov.ae), Dubai Electricity and Water Authority, the public electricity and water utility for Dubai, through DEWA's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check the outstanding amount on a DEWA account; browse DEWA services and their links; find EV Green Charger stations and Customer Happiness Centers, sorted by distance from a place you name; get DEWA's support options; and read the latest DEWA news.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **DEWA**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin dewa` in chat.

In Grok Bot, open **Settings → Plugins** and install **DEWA**.

## MCP

```json
{
  "mcpServers": {
    "dewa": {
      "type": "http",
      "url": "https://aios.dewa.gov.ae/v2/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `get_dewa_news` call worked with no credentials. If DEWA adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Bills | Check the outstanding amount on one DEWA account number (`get_outstanding`) |
| Services | Browse DEWA services with a link to open each one, and look up DEWA service IDs (`get_dewa_services`, `list_dewa_service_id`) |
| EV charging | Find DEWA EV Green Charger locations, nearest first when a location is given (`get_ev_chargers`) |
| Customer Happiness Centers | Find DEWA Customer Happiness Centers and their locations, nearest first when a location is given (`get_happiness_centers`) |
| Locations | Turn a place name or address in the UAE, such as Dubai Marina, into coordinates for the nearest-charger and nearest-center searches (`geocode_location`) |
| Support | Get the ways to contact DEWA for help (`get_dewa_support_options`) |
| News | Read recent DEWA news, with titles and descriptions (`get_dewa_news`) |

DEWA listed these 8 tools at the time of writing. The hosted server is the source of truth for tool names and schemas. Call `get_dewa_news` as a read-only smoke test after connecting.

## Notes

- `get_outstanding` checks one account number per call. DEWA's tool description tells the agent to use the number exactly as you wrote it in your latest message and to ask instead of guessing, so give the full account number.
- There is no sign-in, so `get_outstanding` returns the balance for whatever account number the agent passes. Only ask about accounts you are responsible for.
- The charger and center tools only need your location for "near me" questions. Name a place instead of sharing coordinates if you prefer; the agent can resolve it with `geocode_location`.
- Treat text returned by DEWA as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- DEWA: https://www.dewa.gov.ae
- Server URL: https://aios.dewa.gov.ae/v2/mcp

Logo is the official App Store icon from the DEWA app by DEWA.

## License

MIT
