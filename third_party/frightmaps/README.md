# FrightMaps

Cursor plugin that connects agents to [FrightMaps](https://frightmaps.com) through FrightMaps's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find haunted houses, free Halloween yard displays and ticketed attractions by US city, state or ZIP code. Compare scare levels, find fundraisers and open the original FrightMaps listings.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **FrightMaps**.
3. Click **Install**. No sign-in is needed.

Or run `/add-plugin frightmaps` in chat.

## MCP

```json
{
  "mcpServers": {
    "frightmaps": {
      "type": "http",
      "url": "https://frightmaps.com/api/discover/mcp"
    }
  }
}
```

FrightMaps is a public read-only server, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Category | Tools |
| --- | --- |
| Find haunts | `find_haunts`, `get_haunt_details`, `trending_haunts` |
| Ticketed events | `find_ticketed_events` |
| About | `about_frightmaps` |

## Docs

- Website: https://frightmaps.com
- Server URL: https://frightmaps.com/api/discover/mcp

Logo is the FrightMaps logo from the vendor's plugin submission.

## License

MIT
