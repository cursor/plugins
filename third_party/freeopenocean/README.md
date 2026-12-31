# FreeOpenOcean

Cursor plugin that connects agents to [FreeOpenOcean](https://freeopenocean.com) through FreeOpenOcean's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Get marine weather, tides, measurements, and storm or hazard data with source credits, and search yachts for sale. For planning only, not navigation.

## Install

Open Cursor Settings -> Plugins, search for **FreeOpenOcean**, and click **Install**. Or run:

```
/add-plugin freeopenocean
```

## MCP

```json
{
  "mcpServers": {
    "freeopenocean": {
      "type": "http",
      "url": "https://mcp.freeopenocean.com/mcp/public"
    }
  }
}
```

FreeOpenOcean uses a public endpoint that works without sign-in.

## What agents can do

| Tool | Description |
| --- | --- |
| `describe_site` | Explain what FreeOpenOcean offers, including its pages, languages, map links, and views. |
| `list_weather_views` | List the marine weather maps on FreeOpenOcean, with what each one shows, its layers, and its data sources. |
| `list_regions` | Find a sailing area, strait, bay, or harbor by name and return its position. |
| `build_weather_link` | Create a link that opens a marine weather map for a chosen place, layer, forecast time, model, color theme, and language. |
| `weather_at` | Get the marine forecast for one place at one time, including wind, gusts, waves, swell, currents, tide, temperature, and pressure. |
| `list_chart_layers` | List the layers the nautical chart map can show, what each one contains, where it has data, and whether it is on at the start. |
| `build_chart_link` | Create a link that opens the nautical chart of a place with chosen chart layers, one weather layer, and an optional route. |
| `chart_objects_guide` | Explain what appears after tapping a chart object such as a buoy, light, wreck, depth area, anchorage, bridge, or marina. |
| `routing_guide` | Explain how to plan a boat trip with the FreeOpenOcean route tool, including what it takes into account, its options, and how to compare departure times. |
| `build_route_link` | Create a link that opens a boat route on the chart with the start, waypoints, destination, and departure time filled in. |
| `list_pages` | List the pages of FreeOpenOcean and what each one contains. |
| `build_page_link` | Create a link to a FreeOpenOcean page other than a map, such as settings, boat profile, privacy policy, or contact. |
| `instruments_setup_guide` | Explain how to view a boat's instruments in a web browser through a Signal K server on board, including setup, login, and troubleshooting. |
| `build_instruments_link` | Create a link that opens a boat instrument page, with the demo started or the connection form filled in. |
| `build_settings_link` | Create a link that fills in FreeOpenOcean settings such as units, theme, boat dimensions, map colors, and alarm limits for the person to review and apply. |
| `list_map_settings` | List what can be changed in the look of the chart map, including styles, colors, visible objects, and zoom levels. |
| `search_yachts` | Search yachts and boats for sale by type, make, model, price, size, year, equipment, condition, place, and seller type. |
| `get_yacht` | Get full details of one yacht or boat for sale, including price, dimensions, engines, cabins, equipment, photos, place, and seller. |
| `yacht_listing_guide` | Explain what information a for-sale boat listing on FreeOpenOcean needs before it can be published. |
| `build_yacht_listing_link` | Create a link to a for-sale listing form with the owner's boat details filled in as a draft to check and publish. |
| `plan_boat_connection` | Plan how to connect a boat's equipment so its data shows in a web browser, including what to buy, the steps in order, and what is not confirmed. |
| `sailing_guide` | Explain how sails work and how to use them, covering trim, twist, wind, sail choice, reefing, downwind sailing, storm sails, and care. |
| `sail_calculator` | Calculate sailing figures such as apparent and true wind, sail twist, downwind angles, wind force, and sail area, showing each step. |
| `weather_catalog` | List the available marine weather data and forecast models, with their range, detail, last run, license, and credit. |
| `weather_series` | Get the marine forecast for one place hour by hour or day by day, for up to three layers and four models. |
| `weather_window` | Find when the wind, gusts, and waves at one place are forecast to stay within limits the person sets. |
| `weather_area` | Find the highest and lowest wind, waves, or other forecast values across a sea area at one time, and where they occur. |
| `tides_at` | Get tide times and heights near a place for up to seven days, including high tide, low tide, slack water, flood, and ebb. |
| `climate_at` | Get long-term average sea conditions at one place for a month or the whole year, including wind, gales, waves, currents, and temperature. |
| `observations_near` | Get the latest wind, wave, pressure, temperature, and water level measurements from ships, buoys, and tide gauges near a place. |
| `marine_hazards` | Look up tropical cyclones, tsunami messages, iceberg limits, red tide, Sargassum, pollution, and geomagnetic storm alerts near a place or everywhere. |
| `strait_timing` | Estimate the hours when the current in a strait runs with the chosen direction, and compare forecast wind, gusts, and waves with the person's limits. |

## Docs

- Website: https://freeopenocean.com
- MCP server: https://mcp.freeopenocean.com/mcp/public

Logo is the FreeOpenOcean logo provided by FreeOpenOcean.

## License

MIT
