# Viva La Ventana

Cursor plugin that connects agents to [Viva La Ventana](https://vivalaventana.com) through Viva La Ventana's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find homes, kite lessons, tours, rentals and events in La Ventana and El Sargento, Baja California Sur. Live listings from local owners, in English and Spanish, booked on vivalaventana.com.

## Install

Open Cursor Settings -> Plugins, search for **Viva La Ventana**, and click **Install**. Or run:

```
/add-plugin viva-la-ventana
```

## MCP

```json
{
  "mcpServers": {
    "viva-la-ventana": {
      "type": "http",
      "url": "https://vivalaventana.com/api/mcp"
    }
  }
}
```

Viva La Ventana is a public MCP server. No sign-in required.

## What agents can do

### Search

| Tool | Description |
| --- | --- |
| `search_stays` | Search homes and rooms to rent in La Ventana and El Sargento, with availability for your dates. |
| `search_activities_and_rentals` | Search kite and wing lessons, tours, gear and vehicle rentals, local services, and shop items. |
| `upcoming_events` | List local events such as live music, markets, classes, and community gatherings, with day, time, and place. |
| `get_listing` | Get one listing's description, price, size, and booking page. |

## Docs

- Website: https://vivalaventana.com
- MCP server: https://vivalaventana.com/api/mcp

Logo is the Viva La Ventana logo from the vendor's plugin submission.

## License

MIT
