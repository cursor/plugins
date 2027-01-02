# Car Rental Brain

Cursor plugin that connects agents to [Car Rental Brain](https://carrentalbrain.com) through Car Rental Brain's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Car Rental Brain shows what hiring a car really costs before you book. Give it a place and dates: it returns live offers ranked by the total actually paid, with the deposit, excess, debit-card acceptance, desk hours and a link to book on DiscoverCars. Without dates it uses our own measured figures for 250+ airports in about 50 countries: prices by month, second-driver fees and deposits. In winter it adds the local snow-tyre rule and the cheapest car that meets it. Read-only, no sign-in. We earn a commission when someone books through our links; the traveller pays the same price.

## Install

Open Cursor Settings -> Plugins, search for **Car Rental Brain**, and click **Install**. Or run:

```
/add-plugin car-rental-brain
```

## MCP

```json
{
  "mcpServers": {
    "car-rental-brain": {
      "type": "http",
      "url": "https://app.carrentalbrain.com/mcp"
    }
  }
}
```

Car Rental Brain is a public MCP server. No sign-in required.

## What agents can do

### Live offers and links

| Tool | Description |
| --- | --- |
| `search_rentals` | Find live offers for exact dates, ranked by the total actually paid, with deposit, excess, debit-card acceptance, desk hours, and a booking link. |
| `build_search_link` | Get a link to live prices for your dates and needs. |
| `track_price_link` | Get a link where you can sign up for a price-drop alert for your trip. |

### Measured airport costs

| Tool | Description |
| --- | --- |
| `airport_costs` | See what car hire usually costs at one airport, by pick-up month, with deposits, excess, and late fees. |
| `compare_airports` | Compare airports by real cost, typical deposit, debit-card acceptance, or late desk hours. |
| `recommend_rental` | Estimate the usual total for your dates at one airport and see which suppliers usually suit your needs. |
| `list_airports` | List the airports measured, with the typical rental price per day. |

### Suppliers and desks

| Tool | Description |
| --- | --- |
| `supplier_terms` | Compare companies at one airport by price, second-driver fee, full cover price, deposit, excess, debit-card acceptance, and review scores. |
| `desks_open` | See which car hire desks are still open when you land. |

### About the data

| Tool | Description |
| --- | --- |
| `get_capabilities` | See what Car Rental Brain covers and how fresh its figures are. |

## Docs

- Website: https://carrentalbrain.com
- MCP server: https://app.carrentalbrain.com/mcp

Logo is the Car Rental Brain logo from the vendor's plugin submission.

## License

MIT
