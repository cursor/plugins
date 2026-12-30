# Faceless.video

Cursor plugin that connects agents to [Faceless.video](https://faceless.video) through Faceless.video's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create a faceless channel that writes, edits, and posts faceless videos on autopilot, directly from Grok.

## Install

Open Cursor Settings -> Plugins, search for **Faceless.video**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin faceless-video`.

## MCP

```json
{
  "mcpServers": {
    "faceless-video": {
      "type": "http",
      "url": "https://mcp.faceless.video/api/mcp"
    }
  }
}
```

Faceless.video supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Faceless.video account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account and catalog | `get_account`, `list_video_types`, `list_ai_influencer_assets` |
| Videos and drafts | `list_videos`, `get_video`, `create_studio_video`, `update_video_draft`, `generate_video`, `create_ai_influencer_character` |
| Recurring series | `list_series`, `create_series`, `update_series` |
| Social connections | `start_social_connection`, `get_social_connection_status` |

## Docs

- Website: https://faceless.video
- MCP server: https://mcp.faceless.video/api/mcp

Logo is the Faceless.video logo from the vendor's plugin submission.

## License

MIT
