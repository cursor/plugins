# Lufthaven

Cursor plugin that connects agents to [Lufthaven](https://lufthaven.app) through Lufthaven's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Lufthaven gives the agent live flight status, airport security wait times, Starlink Wi-Fi checks, and Google Flights fare search. Travelers can also sign in with the Lufthaven iPhone app so the agent can read and save the flights they already track.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Lufthaven**.
3. Click **Install**, then complete the Lufthaven sign-in prompt.

Or run `/add-plugin lufthaven` in chat.

## MCP

```json
{
  "mcpServers": {
    "lufthaven": {
      "type": "http",
      "url": "https://lufthaven.app/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Lufthaven sign-in at `lufthaven.app`. Lufthaven supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Lufthaven account.

## What agents can do

| Category | Tools |
| --- | --- |
| Your flights | `travel_status`, `my_flights`, `add_flight` |
| Flights and fares | `flight_status`, `route_flights`, `search_flights` |
| Airports and Wi-Fi | `security_wait`, `starlink_check` |

## Docs

- Website: https://lufthaven.app
- Server URL: https://lufthaven.app/mcp

Logo is the Lufthaven logo from the vendor's plugin submission.

## License

MIT
