# Seline

Cursor plugin that connects agents to [Seline](https://seline.com) through Seline's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Seline is a privacy-friendly website analytics platform. Connect your Seline account to analyze website traffic, understand visitor behavior, explore acquisition sources, track conversions, and get actionable insights using natural language.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Seline**.
3. Click **Install**, then complete the Seline sign-in prompt.

Or run `/add-plugin seline` in chat.

## MCP

```json
{
  "mcpServers": {
    "seline": {
      "type": "http",
      "url": "https://api.seline.com/mcp"
    }
  }
}
```

Auth is OAuth through Seline sign-in. Seline supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Seline account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `seline_get_guidance`, `seline_list_projects`, `seline_get_data`, `seline_get_charges`, `seline_get_events`, `seline_get_funnel`, `seline_get_pages`, `seline_get_visitor`, `seline_get_visitors`, `seline_get_custom_events`, `seline_get_field_keys`, `seline_get_field_values`, `seline_get_property_values`, `seline_get_top_visitors`, `seline_get_visit_metrics`, `seline_get_visitor_events`, `seline_get_visitor_insight`, `seline_get_most_active_visitors`, `seline_create_project` |

## Docs

- Website: https://seline.com
- Server URL: https://api.seline.com/mcp

Logo is the Seline logo from the vendor's plugin submission.

## License

MIT
