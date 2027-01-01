# Jinu

Cursor plugin that connects agents to [Jinu](https://www.jinu.app) through Jinu's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Your local marketplace, right in Grok. Find what you need near you, message sellers, make offers, or say "sell this for me" and Grok writes your listing.

## Install

Open Cursor Settings -> Plugins, search for **Jinu**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin jinu
```

## MCP

```json
{
  "mcpServers": {
    "jinu": {
      "type": "http",
      "url": "https://www.jinu.app/api/mcp/member"
    }
  }
}
```

Jinu supports dynamic client registration (OAuth 2.1 + PKCE), so there is no client ID or API key to configure. Each person signs in with their own Jinu account.

## What agents can do

| Tool | What it does |
| --- | --- |
| `jinu_list_categories` | List available listing categories |
| `jinu_list_markets` | List available Jinu markets |
| `jinu_list_my_listings` | List the signed-in member's own listings |
| `jinu_whoami` | Return the signed-in member profile |
| `jinu_get_listing` | Fetch details for a specific listing |
| `jinu_get_seller` | Fetch seller details for a listing |
| `jinu_search_listings` | Search Jinu listings by query and filters |
| `jinu_get_pending_action` | Check pending actions for the signed-in member |

## Docs

- Website: https://www.jinu.app
- MCP server: https://www.jinu.app/api/mcp/member

Logo is the Jinu logo from the vendor's plugin submission.

## License

MIT
