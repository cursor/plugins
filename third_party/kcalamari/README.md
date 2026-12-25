# kcalamari

Cursor plugin that connects agents to [kcalamari](https://kcalamari.com) through kcalamari's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

kcalamari lets you log meals, find saved foods and check your calories and protein against your goals in Grok Bot.

## Install

In Cursor, open **Settings -> Plugins**, search for **kcalamari**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin kcalamari
```

## MCP

```json
{
  "mcpServers": {
    "kcalamari": {
      "type": "http",
      "url": "https://api.kcalamari.com/mcp"
    }
  }
}
```

kcalamari supports OAuth 2.0 sign-in, so there is no client ID or API key to configure. Each person signs in with their own kcalamari account.

## What agents can do

### Food Diary and Goals

| Tool | Description |
| --- | --- |
| `get_connection_info` | Check the current kcalamari connection and account status. |
| `read_food_entries` | Read logged meals and food entries for a given date. |
| `read_macro_goals` | Read daily calorie and macronutrient targets. |
| `read_saved_foods` | List saved foods in your kcalamari library. |
| `search_saved_foods` | Search your saved foods by name or keyword. |
| `add_food_entry` | Log a new food or meal entry to your diary. |
| `add_saved_food_entry` | Log an entry from your saved foods library. |

## Docs

- Website: https://kcalamari.com
- MCP server URL: `https://api.kcalamari.com/mcp`

Logo is the kcalamari logo from the vendor's plugin submission.

## License

MIT
