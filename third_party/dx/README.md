# dx

Cursor plugin that connects agents to [dx](https://dxmcp.com) through dx's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Remote MCP server that lets Claude, ChatGPT or Codex find outlier Reels, TikToks and LinkedIn posts, explain why they worked, and draft scripts in your voice.

## Install

Open Cursor Settings -> Plugins, search for **dx**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin dx`.

## MCP

```json
{
  "mcpServers": {
    "dx": {
      "type": "http",
      "url": "https://dxmcp.com/mcp"
    }
  }
}
```

dx supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own dx account.

## What agents can do

| Tool |
| --- |
| `analyze_account` |
| `breakdown_competitor` |
| `breakdown_video` |
| `brief_for_creators` |
| `connect_account` |
| `draft_profile` |
| `draft_scripts` |
| `find_outliers` |
| `get_job` |
| `get_profile` |
| `get_report` |
| `get_results` |
| `list_accounts` |
| `log_post` |
| `pooled_patterns` |
| `review_draft` |
| `save_breakdown` |
| `save_competitor_breakdown` |
| `save_script` |
| `track_accounts` |
| `update_profile` |
| `weekly_plan` |

## Docs

- Website: https://dxmcp.com
- MCP Server URL: `https://dxmcp.com/mcp`

Logo is the dx logo from the vendor's plugin submission.

## License

MIT
