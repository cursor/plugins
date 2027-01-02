# Levea

Cursor plugin that connects agents to [Levea](https://www.livecore.ai) through Levea's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Describe the video you want. The agent plans the edit, Levea runs each step on a cloud timeline, and the agent checks rendered frames before exporting an MP4. Cut clips from long recordings, add captions in 200+ styles, reframe 16:9 video to 9:16 around the active speaker, remove silences, add B-roll, motion graphics, voiceover and music, and export for TikTok, Reels, Shorts and YouTube.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Levea**.
3. Click **Install**, then complete the Levea sign-in prompt at `livecore.ai` and click **Allow access**.

Or run `/add-plugin levea` in chat.

In Grok Bot, open **Settings → Plugins**, install **Levea**, and complete the same Levea sign-in.

## MCP

```json
{
  "mcpServers": {
    "levea": {
      "type": "http",
      "url": "https://api.livecore.ai/api/v1/misc/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (`S256`) and Dynamic Client Registration (`https://api.livecore.ai/api/v1/misc/oauth/register`) against `api.livecore.ai`, with the `levea` scope, or `levea:read` for read-only access (advertised at `https://api.livecore.ai/.well-known/oauth-protected-resource/api/v1/misc/mcp`). Cursor registers itself and prompts for Levea sign-in when the plugin connects, so there is no API key or client ID to configure.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path and display the Connect card.

Levea also accepts a personal API key via `Authorization: Bearer <LEVEA_API_KEY>` for non-OAuth clients. Cursor and Grok Bot support OAuth, so you do not need an API key.

## Before you connect

You need a Levea account (`https://www.livecore.ai`). New accounts can be created for free during first sign-in. The free plan covers 3 edits a month, exported at 720p with a watermark.

## What agents can do

| Area | Tools |
| --- | --- |
| Direct canonical actions & preview | `search_tools`, `get_action_schema`, `execute_action`, `execute_batch`, `render_preview`, `source_map`, `timeline_view` |
| Built-in craft skills (100+ playbooks) and your own | `search_skills`, `load_skill`, `read_skill_resource`, `save_skill`, `delete_skill` |
| Custom GPU effects | `create_shader_effect`, `list_shader_effects`, `apply_shader_effect`, `delete_shader_effect` |
| Job & task polling | `check_job_status`, `check_task_status` |
| Caption templates (200+ styles) | `list_caption_templates`, `apply_caption_template`, `save_caption_template`, `save_current_caption_template`, `delete_caption_template` |
| Brand kits | `list_brand_kits`, `get_brand_kit`, `create_brand_kit`, `update_brand_kit`, `delete_brand_kit` |
| Projects | `list_projects`, `get_project`, `create_project`, `delete_project` |
| Assets | `asset_upload_url`, `list_assets`, `delete_asset`, `transcribe_asset` |
| Diagnostics | `editor_health` |

The hosted runtime is the source of truth for tool names and schemas.

## Notes

- Inspect footage with `source_map` and `timeline_view`, run edits via `execute_action` / `execute_batch`, visually verify rendered GPU frames with `render_preview`, and poll cloud MP4 exports with `check_job_status`.
- Pass `dry_run: true` on `execute_batch` to validate every action parameter before executing; every call is saved as a version (`UNDO` / `restore_version`).
- Supports the full After Effects 6-Pillar Suite (shape layers with Trim Paths, Repeaters & Merge Paths, roving/hold/C1/easy-ease/loop keyframes, 180° shutter motion blur at 60 fps, 3D Null parenting rigs, 3D scene lights & camera DOF, stacked 3D text animators, optical-flow `pixel_motion` retime, Keylight keying, Matte Choker, Light Wrap, AE distort & fractal noise, and 10-bit HEVC / ProRes 4444 alpha export).
- `delete_project`, `delete_asset`, `delete_brand_kit`, `delete_caption_template`, `delete_shader_effect`, and `delete_skill` are irreversible.

## Docs

- Levea: https://www.livecore.ai
- Source and MCP docs: https://github.com/brajendrak00068/agentic-ai-video-production/blob/main/mcp-server/README.md
- Server URL: https://api.livecore.ai/api/v1/misc/mcp
- Support: brajendra@livecore.ai

Logo is Levea's official app icon.

## License

MIT
