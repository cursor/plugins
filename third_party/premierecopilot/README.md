# PremiereCopilot

Cursor plugin that connects agents to [PremiereCopilot](https://www.premierecopilot.com) through PremiereCopilot's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

PremiereCopilot is a panel for Adobe Premiere Pro and DaVinci Resolve. Its MCP server lets the agent read and edit the timeline open on your computer: cuts, captions, reframing, effects, titles, an AI rough cut, viral clips, and motion graphics. The agent sends instructions and the panel runs them inside your editor, so your footage stays on your computer.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **PremiereCopilot**.
3. Click **Install**, then sign in with your own PremiereCopilot account and approve access.

Or run `/add-plugin premierecopilot` in chat.

In Grok Bot, open **Settings → Plugins**, install **PremiereCopilot**, and complete the same PremiereCopilot sign-in.

## MCP

```json
{
  "mcpServers": {
    "premierecopilot": {
      "type": "http",
      "url": "https://mcp.premierecopilot.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. PremiereCopilot uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for PremiereCopilot sign-in when the plugin connects, and each user signs in with their own PremiereCopilot account. A free PremiereCopilot account is enough to connect.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

Install the free PremiereCopilot panel in Premiere Pro or DaVinci Resolve, sign in to it with the same account, and keep the panel open while you work. The tools only reach your project while the panel is connected; `premierecopilot_connection_status` checks it.

## What agents can do

| Area | Tools |
| --- | --- |
| Timeline | `timeline_get_active`, `timeline_read`, `timeline_preview`, `timeline_see_frame`, `timeline_open`, `timeline_edit`, `timeline_create_edit`, `timeline_edit_effects`, `timeline_transform`, `timeline_round_corners`, `timeline_reframe`, `timeline_read_effects`, `timeline_update_settings`, `premierecopilot_design_image` |
| Export | `timeline_export_formats`, `timeline_export` |
| Project | `project_read_bins`, `project_search`, `project_create_sequence`, `project_duplicate_sequence`, `project_create_bin`, `project_rename_items`, `project_move_items` |
| Connection and jobs | `premierecopilot_connection_status`, `premierecopilot_job_result` |
| Transcription and cuts | `premierecopilot_run_transcription`, `premierecopilot_get_transcription`, `premierecopilot_jump_cut`, `premierecopilot_rough_cut_analyze`, `premierecopilot_rough_cut_apply` |
| Viral clips | `premierecopilot_smart_virals_analyze`, `premierecopilot_smart_virals_create` |
| Captions | `premierecopilot_caption_styles`, `premierecopilot_captions_list`, `premierecopilot_captions` |
| Effects and multicam | `premierecopilot_auto_zoom`, `premierecopilot_smart_sync`, `premierecopilot_podcast` |
| Motion graphics | `premierecopilot_vibe_motion_brief`, `premierecopilot_vibe_motion_render`, `premierecopilot_upload_html` |
| Clips and music | `premierecopilot_index_clips`, `premierecopilot_get_clip_descriptions`, `premierecopilot_get_music` |

This list comes from PremiereCopilot's [tool reference](https://github.com/premierecopilot/premiere-pro-mcp). The hosted server listed 47 tools when this plugin was added.

## Notes

- Most editing tools change your open project. `premierecopilot_rough_cut_apply` backs up the sequence first; for other edits, keep your own save point before large changes.
- These tools spend PremiereCopilot credits: `timeline_reframe`, `premierecopilot_run_transcription`, `premierecopilot_jump_cut`, `premierecopilot_rough_cut_analyze`, `premierecopilot_smart_virals_analyze`, `premierecopilot_captions` (when adding captions), `premierecopilot_podcast`, `premierecopilot_vibe_motion_render`, `premierecopilot_index_clips`, and `premierecopilot_get_music`. The agent asks before running them, and many accept `estimate: true` for a free price.
- `timeline_export` writes video or audio files to your disk and never overwrites a file.
- Track names start at 0 in every tool: `V0` and `A0` are V1 and A1 in your editor.
- Revoke access by disconnecting the plugin.

## Docs

- PremiereCopilot MCP: https://www.premierecopilot.com/en/mcp
- MCP integration docs: https://docs.premierecopilot.com/integrations/mcp
- Tool reference: https://github.com/premierecopilot/premiere-pro-mcp
- Panel installer: https://github.com/premierecopilot/premierecopilot
- Server URL: https://mcp.premierecopilot.com/mcp

Logo is PremiereCopilot's official mark, from the `premierecopilot` GitHub organization avatar, at its native 256×256.

## License

MIT
