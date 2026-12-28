# Morel

Cursor plugin that connects agents to [Morel](https://morel.app) through Morel's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Morel is a social food app (morel.app). This connector lets a member use Grok to find restaurants by mood, dish or area, read a place's top dishes, menu, hours and price, log a visit and rate the dishes they ate, save places to their lists, remember what they like or avoid, and plan a meal with a friend or a group from the places they all want to try. Every tool acts as the signed-in member through OAuth. Friend data follows each friend's privacy settings. Results contain no ads or paid placement.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Morel**.
3. Click **Install**, then complete the Morel sign-in prompt.

Or run `/add-plugin morel` in chat.

## MCP

```json
{
  "mcpServers": {
    "morel": {
      "type": "http",
      "url": "https://morel.app/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Morel sign-in at `morel.app`. Morel supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Morel account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `search_places`, `show_places`, `get_place`, `what_to_order`, `get_friends`, `get_my_visits`, `get_my_morel`, `log_visit`, `rate_visit`, `add_photos`, `answer_follow_up`, `follow_person`, `unfollow_person`, `edit_my_morel`, `save_place`, `plan_visit`, `set_taste`, `add_dish_note`, `upvote_dish_note`, `report_dish_note` |

## Docs

- Website: https://morel.app
- Server URL: https://morel.app/api/mcp

Logo is the Morel logo from the vendor's plugin submission.

## License

MIT
