# Epsilo

Cursor plugin that connects agents to [Epsilo](https://epsilo.ai) through Epsilo's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your ads across every ad network you connect to Epsilo: spend, ROAS, campaigns and products on Meta, TikTok, ChatGPT Ads, Shopee, Lazada and more. Every tool is read-only.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Epsilo**.
3. Click **Install**, then complete the Epsilo sign-in prompt.

Or run `/add-plugin epsilo` in chat.

## MCP

```json
{
  "mcpServers": {
    "epsilo": {
      "type": "http",
      "url": "https://mcp.epsilo.ai/ads"
    }
  }
}
```

Epsilo supports OAuth 2.1 with PKCE (S256) and dynamic client registration, so there is no client ID or API key to configure. The server answers `401` with `resource_metadata` pointing at `https://mcp.epsilo.ai/.well-known/oauth-protected-resource/ads`. Each person signs in with their own Epsilo account and sees only the workspaces and ad accounts that account can read.

## What agents can do

| Category | Tools |
| --- | --- |
| Ad data | `query_database`: run one read-only SQL SELECT over the signed-in user's ad data across every connected ad network |
| Schema and metrics | `get_database_schema`, `describe_table`, `list_dimensions`: find tables, columns and values; `find_metric`: check a metric's definition |
| Ad network accounts | `query_ad_network`: read the ad network connections of a workspace |
| Help | `search_product_docs`: search Epsilo's product documentation |
| Epsilo One | `open_epsilo`: open Epsilo One beside the conversation |

The hosted runtime is the source of truth for tool names and schemas.

## Docs

- Website: https://epsilo.ai
- Server URL: https://mcp.epsilo.ai/ads
- Vendor plugin repository: https://github.com/epsilo-ai/cursor-plugin

## License

MIT
