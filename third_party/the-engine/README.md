# The Engine

Cursor plugin that connects agents to [The Engine](https://theengine.dev) through The Engine's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make marketing videos, images and voiceovers from your chat. Describe what you want or share a video to remake, pick who appears and which voice speaks, and The Engine produces it in your account: UGC ads, product videos, presenter videos with your own avatar, remakes and edits. You see the price before any paid work starts, and nothing is made until you say yes.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **The Engine**.
3. Click **Install**, then complete The Engine sign-in prompt.

Or run `/add-plugin the-engine` in chat.

## MCP

```json
{
  "mcpServers": {
    "the-engine": {
      "type": "http",
      "url": "https://mcp.theengine.dev/mcp"
    }
  }
}
```

The Engine supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own The Engine account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `ping`, `whoami`, `get_brand`, `list_notifications`, `present` |
| Projects and plans | `start_project`, `get_plan`, `save_plan`, `approve_plan`, `follow_quote`, `follow_task`, `follow_upload`, `check_script`, `find_campaign_scripts`, `get_campaign_script` |
| Videos | `create_video`, `create_scene_video`, `create_talking_head_video`, `remake_video`, `edit_video`, `assemble_video`, `render_scene`, `upscale_video`, `fix_lipsync`, `get_video`, `list_videos`, `review_video`, `delete_video`, `video_action`, `analyze_video`, `analyze_video_link` |
| Formats | `list_video_formats`, `read_format_brief`, `set_video_format`, `set_video_duration`, `set_video_frame` |
| Assets and library | `add_asset`, `analyze_asset`, `list_assets`, `list_library`, `manage_library`, `edit_media`, `generate_image` |
| Avatars, voice and music | `create_avatar`, `get_character_sheets`, `save_character_sheet`, `clone_voice`, `use_voice`, `generate_voiceover`, `save_music`, `use_music_track`, `separate_audio` |
| Jobs | `list_jobs`, `get_job_status`, `cancel_job` |

## Docs

- Website: https://theengine.dev
- Server URL: https://mcp.theengine.dev/mcp

Logo is The Engine logo from the vendor's plugin submission.

## License

MIT
