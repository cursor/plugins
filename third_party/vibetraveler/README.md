# VibeTraveler

Cursor plugin that connects agents to [VibeTraveler](https://www.vibetraveler.com) through VibeTraveler's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

VibeTraveler helps travelers find hotels, compare up to four locations, and check live prepaid rates for a specific stay. Compare room totals, meal plans, local charges and cancellation deadlines, then follow a dated hotel link to review and book on VibeTraveler. The four read-only tools are free to use and cannot book, charge or cancel.

## Install

Open Cursor Settings -> Plugins, search for **VibeTraveler**, and click **Install**. Or run:

```
/add-plugin vibetraveler
```

## MCP

```json
{
  "mcpServers": {
    "vibetraveler": {
      "type": "http",
      "url": "https://www.vibetraveler.com/mcp/public"
    }
  }
}
```

VibeTraveler works without sign-in. It also supports OAuth sign-in.

## What agents can do

### Hotels

| Tool | Description |
| --- | --- |
| `search` | Look up a city, hotel, brand, airport code, or landmark. |
| `fetch` | Read one public record from search. |
| `compare_hotels` | Compare up to four hotels, with addresses and approximate distances. |
| `get_live_rates` | Get recent prepaid rates for one hotel and one room, for stays of 1 to 30 nights. |

## Docs

- Website: https://www.vibetraveler.com
- MCP server: https://www.vibetraveler.com/mcp/public

Logo is the VibeTraveler logo from the vendor's plugin submission.

## License

MIT
