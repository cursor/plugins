# Everything Marketplaces

Cursor plugin that connects agents to [Everything Marketplaces](https://www.everythingmarketplaces.com) through Everything Marketplaces's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Research marketplaces, find tools, experts and investors, and use the Everything Marketplaces community from your AI assistant. Search 9,500+ community posts, 200+ group chat recordings, the marketplace toolkit and our investor database, go through Marketplace School, and post or reply under your own name once you approve the text. Requires an active Everything Marketplaces membership; you log in with your membership to connect.

## Install

Open Cursor Settings -> Plugins, search for Everything Marketplaces, click Install, and complete the sign-in prompt. You can also run `/add-plugin everything-marketplaces`.

## MCP

```json
{
  "mcpServers": {
    "everything-marketplaces": {
      "type": "http",
      "url": "https://www.everythingmarketplaces.com/api/mcp",
      "placement": "server"
    }
  }
}
```

Everything Marketplaces supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Everything Marketplaces membership account.

## What agents can do

| Tool |
| --- |
| `whoami` |
| `find_tools` |
| `find_investors` |
| `find_experts` |
| `search` |
| `search_knowledge_hub` |
| `get_page` |
| `search_community` |
| `read_community_post` |
| `community_feed` |
| `community_events` |
| `list_community_spaces` |
| `list_space_posts` |
| `list_space_topics` |
| `list_launches` |
| `list_member_deals` |
| `school_syllabus` |
| `get_lesson` |
| `school_glossary` |
| `create_community_post` |
| `reply_in_community` |
| `follow_community_post` |
| `rsvp_community_event` |
| `set_space_alerts` |

## Docs

- Website: https://www.everythingmarketplaces.com
- MCP Server URL: `https://www.everythingmarketplaces.com/api/mcp`

Logo is the Everything Marketplaces logo from the vendor's plugin submission.

## License

MIT
