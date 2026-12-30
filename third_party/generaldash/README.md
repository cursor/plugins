# GeneralDash

Cursor plugin that connects agents to [GeneralDash](https://generaldash.com) through GeneralDash's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare Google and Bing search traffic, find pages losing clicks, and see which AI referrals led to key events in Google Analytics 4. The plugin reads reports from an active paid GeneralDash account at no extra charge.

## Install

In Cursor, open **Settings -> Plugins**, search for **GeneralDash**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin generaldash`.

## MCP

```json
{
  "mcpServers": {
    "generaldash": {
      "type": "http",
      "url": "https://generaldash.com/mcp"
    }
  }
}
```

GeneralDash supports OAuth 2.0 with dynamic client registration (read-only `seo:read` scope), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | Tools |
| --- | --- |
| GeneralDash | `attribution`, `experiments`, `indexing`, `list_sites`, `opportunities`, `performance`, `show_dashboard` |

## Docs

- Website: https://generaldash.com
- MCP server: https://generaldash.com/mcp

Logo is the GeneralDash logo from the vendor's plugin submission.

## License

MIT
