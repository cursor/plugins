# 17TRACK

Cursor plugin that connects agents to [17TRACK](https://www.17track.net) through 17TRACK's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Track a package by number and see its latest carrier scan, including the time and location when available. With a connected 17TRACK API account, users can also follow pending lookups, see which carriers handled their shipments, and check their remaining tracking quota.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **17TRACK**.
3. Click **Install**, then complete the 17TRACK sign-in prompt.

Or run `/add-plugin 17track` in chat.

## MCP

```json
{
  "mcpServers": {
    "17track": {
      "type": "http",
      "url": "https://agents.17track.net/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through 17TRACK sign-in at `agents.17track.net`. 17TRACK supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own 17TRACK account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `track_shipment`, `tracking_task`, `cancel_tracking_task`, `list_supported_carriers`, `get_quota` |

## Docs

- Website: https://www.17track.net
- Server URL: https://agents.17track.net/mcp

Logo is the 17TRACK logo from the vendor's plugin submission.

## License

MIT
