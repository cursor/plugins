# contentgrove

Cursor plugin that connects agents to [contentgrove](https://contentgrove.io) through contentgrove's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

See which YouTube videos drive sales for your business. Compare them by views, tracked clicks, conversions, and attributed revenue. Review your tracking links and funnels, and see where your audience is and which devices they use.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **contentgrove**.
3. Click **Install**, then complete the contentgrove sign-in prompt.

Or run `/add-plugin contentgrove` in chat.

## MCP

```json
{
  "mcpServers": {
    "contentgrove": {
      "type": "http",
      "url": "https://app.contentgrove.io/api/mcp"
    }
  }
}
```

contentgrove supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own contentgrove account.

## What agents can do

| Tool |
| --- |
| `get_analytics_overview` |
| `get_funnel_stage_counts` |
| `get_geo_device_breakdown` |
| `get_link_performance` |
| `get_playbook` |
| `get_video_performance` |
| `list_funnels` |
| `list_tags` |
| `list_tracking_links` |

## Docs

- Website: https://contentgrove.io
- Server URL: https://app.contentgrove.io/api/mcp

Logo is the contentgrove logo from the vendor's plugin submission.

## License

MIT
