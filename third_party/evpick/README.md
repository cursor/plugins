# EVPick

Cursor plugin that connects agents to [EVPick](https://evpick.ai) through EVPick's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

EVPick compares the electric cars sold in 23 countries from its own catalogue of models, versions and entry prices. Look a car up, find models that fit a budget, body type, range or seats in one country, see what each model costs in each country, and compare up to six cars with EVPick's charging-time and real-world motorway range estimates, each answer with the evpick.ai page behind it. Read-only. Needs a free EVPick account (100 calls a day).

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **EVPick**.
3. Click **Install**, then complete the EVPick sign-in prompt.

Or run `/add-plugin evpick` in chat.

## MCP

```json
{
  "mcpServers": {
    "evpick": {
      "type": "http",
      "url": "https://api.evpick.ai/functions/v1/mcp-public"
    }
  }
}
```

EVPick supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own free EVPick account.

## What agents can do

| Category | Tools |
| --- | --- |
| Search | `search_cars`, `find_cars`, `find_pages` |
| Prices | `entity_prices` |
| Compare | `compare_cars` |

## Docs

- Website: https://evpick.ai
- Server URL: https://api.evpick.ai/functions/v1/mcp-public

Logo is the EVPick logo from the vendor's plugin submission.

## License

MIT
