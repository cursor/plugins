# PlaneWX

Cursor plugin that connects agents to [PlaneWX](https://www.planewx.ai) through PlaneWX's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

PlaneWX is weather decision support for general aviation pilots. Ask about your flights in plain language and get the same WX Score and briefing you see in the PlaneWX app, scored against your own aircraft and personal minimums. Ask "what's the WX Score for KGDJ to 8V2 Saturday at 9 AM in my Cirrus?" and PlaneWX scores the route and departure time and returns the WX Score with the main reasons and a link to the full briefing in PlaneWX.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **PlaneWX**.
3. Click **Install**, then complete the PlaneWX sign-in prompt.

Or run `/add-plugin planewx` in chat.

## MCP

```json
{
  "mcpServers": {
    "planewx": {
      "type": "http",
      "url": "https://app.planewx.ai/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through PlaneWX sign-in. PlaneWX supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own PlaneWX account.

## What agents can do

| Category | Tools |
| --- | --- |
| Pilot and aircraft | `get_pilot_profile`, `get_my_limits` |
| Trips and scores | `list_trips`, `get_trip_briefing`, `score_trip`, `find_departure_windows`, `get_window_results`, `save_candidate_as_trip` |
| Airports | `resolve_airport` |
| Feedback | `report_discrepancy` |

## Docs

- Website: https://www.planewx.ai
- Server URL: https://app.planewx.ai/api/mcp

Logo is the PlaneWX logo from the vendor's plugin submission.

## License

MIT
