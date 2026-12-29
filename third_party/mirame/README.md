# MiraMe

Cursor plugin that connects agents to [MiraMe](https://mirame.style) through MiraMe's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect your real MiraMe wardrobe for personalized outfit recommendations, calendar outfit planning, color season styling, and smart packing lists.

## Install

In Cursor, open **Settings -> Plugins**, search for **MiraMe**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin mirame
```

## MCP

```json
{
  "mcpServers": {
    "mirame": {
      "type": "http",
      "url": "https://app.mirame.style/mcp"
    }
  }
}
```

MiraMe supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own MiraMe account.

## What agents can do

### About and Styling Context

| Tool | Description |
| --- | --- |
| `about_mirame` | About MiraMe |
| `get_intake_status` | Get intake status |
| `get_styling_context` | Get styling context |

### Outfits

| Tool | Description |
| --- | --- |
| `get_daily_outfits` | Get daily outfits |
| `check_outfit_match` | Check an outfit match |
| `list_saved_outfits` | List saved outfits |
| `get_saved_outfit` | Get a saved outfit |

### Schedule and Trips

| Tool | Description |
| --- | --- |
| `get_schedule` | Get the schedule |
| `get_trip` | Get a trip |

### Wardrobe

| Tool | Description |
| --- | --- |
| `get_closet_summary` | Get a closet summary |
| `search_wardrobe` | Search the wardrobe |
| `get_wear_history` | Get wear history |
| `get_wardrobe_gaps` | Get wardrobe gaps |

### Shopping

| Tool | Description |
| --- | --- |
| `find_items_to_buy` | Find items to buy |
| `style_product_with_closet` | Style a product with the closet |

## Docs

- Website: https://mirame.style
- MCP Server URL: https://app.mirame.style/mcp

Logo is the MiraMe logo from `mirame.style`.

## License

MIT
