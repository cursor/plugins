# MyBestSim

Cursor plugin that connects agents to [MyBestSim](https://mybestsim.com) through MyBestSim's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

MyBestSim is an independent comparator of prepaid travel eSIM plans, not owned by any eSIM provider. It compares plans from more than 30 providers across 234 destinations, with prices refreshed daily. Ask in plain words: it finds and compares plans by data, trip length and budget, plans trips through several countries, estimates how much data a trip needs from your habits, checks whether a phone supports eSIM, and shares its own hands-on tests of providers. Same rules for every provider. Free, no account. MyBestSim is paid a commission by providers; this never changes the results.

## Install

Open Cursor Settings -> Plugins, search for **MyBestSim**, and click **Install**. Or run:

```
/add-plugin mybestsim
```

## MCP

```json
{
  "mcpServers": {
    "mybestsim": {
      "type": "http",
      "url": "https://mcp.mybestsim.com/grok/mcp"
    }
  }
}
```

MyBestSim is a public MCP server. No sign-in required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_esim_plans` | Search prepaid travel eSIM plans for a country or region by data, trip length, and budget. |
| `plan_trip_esim` | Compare eSIM options and total prices for a trip through several countries or regions. |
| `get_destination_overview` | See typical eSIM prices and the number of plans and providers for a destination. |
| `get_esim_plan` | Get the coverage, features, data allowance, validity, and price of one eSIM plan. |
| `get_esim_provider` | Look up an eSIM provider's profile, ratings, reviews, and test results. |
| `estimate_data_usage` | Estimate how much mobile data a trip needs based on your usage habits. |
| `check_phone_esim_compatibility` | Check whether a phone model supports eSIM. |

## Docs

- Website: https://mybestsim.com
- MCP server: https://mcp.mybestsim.com/grok/mcp

Logo is the MyBestSim logo provided by MyBestSim.

## License

MIT
