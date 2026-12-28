# Fish Audio

Cursor plugin that connects agents to [Fish Audio](https://docs.fish.audio), the text-to-speech and voice cloning platform, through Fish Audio's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search the voice library, clone and design voices; turn text into speech, including multi-speaker dialogue, and transcribe audio; generate and search sound effects; estimate and generate images, image edits, and video; build multi-speaker audiobooks, podcasts, and voice-acting projects in Story Studio, then export and share them; manage the asset library and avatars; and check credits and workspaces in the signed-in Fish Audio account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Fish Audio**.
3. Click **Install**, then complete the Fish Audio sign-in prompt and approve access.

Or run `/add-plugin fish-audio` in chat.

In Grok Bot, open **Settings → Plugins**, install **Fish Audio**, and complete the same Fish Audio sign-in.

## MCP

```json
{
  "mcpServers": {
    "fish-audio": {
      "type": "http",
      "url": "https://api.fish.audio/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with dynamic client registration through Fish Audio sign-in. Cursor prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Fish Audio account and picks the team the connection works in.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Fish Audio account. Usage is billed to your Fish Audio plan's credits, the same way as the web app, not through the developer API. Every account sees the same tools, and plan limits are checked when a tool runs: video (including lip sync and talking avatars) needs a Plus plan or higher, Story Studio export needs a paid plan, free plans limit image generation, and your plan sets how many private or unlisted voices you can keep.

## What agents can do

| Area | Tools |
| --- | --- |
| Voices | `search_voices`, `get_voice`, `create_voice_clone`, `verify_voice_clone`, `design_voice`, `save_designed_voice` |
| Speech and transcription | `text_to_speech`, `get_speech`, `list_speech_history`, `speech_to_text` |
| Sound effects | `generate_sound_effect`, `get_audio_task`, `search_sound_effects` |
| File uploads | `get_upload_url`, `create_media_upload` |
| Images and video | `list_media_models`, `get_media_model`, `estimate_image_generation`, `estimate_image_edit`, `estimate_video_generation`, `generate_image`, `generate_image_edit`, `generate_video`, `get_generation_status`, `get_generation_result`, `list_media_generations` |
| Story Studio projects | `studio_help`, `studio_list_projects`, `studio_project`, `studio_create_project`, `studio_import_document`, `studio_import_script`, `studio_update_project`, `studio_create_chapter`, `studio_update_chapter`, `studio_recast_speaker` |
| Story Studio blocks and audio | `studio_read_blocks`, `studio_find`, `studio_write_blocks`, `studio_enhance_text`, `studio_generate`, `studio_perform`, `studio_retake`, `studio_list_takes`, `studio_adopt_take`, `studio_rate_take` |
| Story Studio export and sharing | `studio_export`, `studio_share`, `studio_share_comments` |
| Asset library | `list_assets`, `get_asset`, `save_asset`, `update_asset`, `list_asset_collections`, `get_asset_collection`, `create_asset_folder`, `create_avatar`, `update_asset_collection` |
| Account and feedback | `get_credit_balance`, `list_my_workspaces`, `submit_feedback` |

Fish Audio listed 61 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see [Fish Audio's MCP tools reference](https://docs.fish.audio/overview/mcp/tools) for the current list. Call `get_credit_balance` as a read-only smoke test after connecting; it returns your plan, remaining credits, and the per-call speech limit.

## Notes

- `text_to_speech` and `studio_generate`, `studio_perform`, `studio_retake`, and `studio_export` cost 1 credit per UTF-8 byte of text, so most Chinese, Japanese, and Korean characters cost three times as much as English letters. Speech in another team's professional voice clone costs double, and failed generations are refunded.
- `speech_to_text` is charged by audio length (`flash` costs less than `pro`), and `generate_sound_effect` also spends credits. `generate_image`, `generate_image_edit`, and `generate_video` charge the price from their estimate; the agent should show the estimate and wait for your approval before generating. If the price changes before it submits, nothing is charged.
- Voice search and cloning, uploads, Story Studio import and editing, estimates, and the asset library are free.
- Long `text_to_speech` jobs return a task id after about 45 seconds; `get_speech` returns the audio when it is ready, and `list_speech_history` finds a generation whose response was lost, so it is not paid for twice.
- New voice clones are unlisted by default, so anyone with the voice ID can use them. Ask for a private voice to keep it to your workspace. `create_voice_clone` needs your confirmation that you own the voice or have the speaker's permission.
- Generated audio, images, and videos come back as permanent links that anyone with the link can open. Local files uploaded for transcription or cloning are deleted after 7 days; image and video inputs stay in your workspace.
- No tool deletes Story Studio projects, chapters, or asset library files; do that in the Fish Audio web app.
- The connection is bound to the team you chose at sign-in. To work in another team, connect again and choose that team.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Fish Audio MCP server: https://docs.fish.audio/overview/mcp
- MCP tools reference: https://docs.fish.audio/overview/mcp/tools
- Server URL: https://api.fish.audio/mcp

Logo is the official logo published in Fish Audio's `fishaudio/fish-audio-plugin` repository on GitHub (`plugins/fish-audio/assets/logo.png`).

## License

MIT
