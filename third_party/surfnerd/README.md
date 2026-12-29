# Surfnerd

Cursor plugin that connects agents to [Surfnerd](https://www.surfnerd.com) through Surfnerd's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Surf forecasts in Grok. Ask Grok where and when to surf, and it finds spots, reads spot guides and checks hourly surf windows, waves, wind and tide for you.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Surfnerd**.
3. Click **Install**, then complete the Surfnerd sign-in prompt.

Or run `/add-plugin surfnerd` in chat.

## MCP

```json
{
  "mcpServers": {
    "surfnerd": {
      "type": "http",
      "url": "https://www.surfnerd.com/mcp"
    }
  }
}
```

Surfnerd supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own Surfnerd account.

## What agents can do

| Category | Tools |
| --- | --- |
| Find spots | `search_spots`, `find_nearby_spots`, `list_countries`, `list_regions`, `list_towns`, `list_spots_by_town`, `list_spots_by_region` |
| Spot guides and forecasts | `get_spot`, `get_spot_forecast`, `get_surf_predictions` |
| Your account | `whoami`, `get_my_spots`, `get_my_timeline` |
| Favorites and watched spots | `add_favorite_spot`, `remove_favorite_spot`, `watch_spot`, `unwatch_spot` |

## Docs

- Website: https://www.surfnerd.com
- Server URL: https://www.surfnerd.com/mcp

Logo is the Surfnerd logo from the vendor's plugin submission.

## License

MIT
