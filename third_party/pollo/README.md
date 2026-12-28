# Pollo AI

Cursor plugin that connects agents to [Pollo AI](https://pollo.ai/mcp), a multi-model studio with one account and one credit balance for image, video, audio, and music models such as Seedance, Kling, Veo, Sora, GPT Image, and Nano Banana, through Pollo AI's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

List models and read their input fields; estimate credits; generate images, videos, speech, and music, singly or in batches; upload reference files; edit media (remove backgrounds or burned-in subtitles, upscale, reframe, extend, restyle, drive motion, swap faces); transcribe and translate video; list or clone voices; organize assets, characters, and products in Space and Elements; build and export multi-shot cuts in Director; and check your credit balance and plans.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Pollo AI**.
3. Click **Install**, then complete the Pollo AI sign-in prompt and approve access.

Or run `/add-plugin pollo` in chat.

In Grok Bot, open **Settings → Plugins**, install **Pollo AI**, and complete the same Pollo AI sign-in.

## MCP

```json
{
  "mcpServers": {
    "pollo": {
      "type": "http",
      "url": "https://mcp.pollo.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through Pollo AI sign-in, with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Pollo AI sign-in when the plugin connects, and each user signs in with their own Pollo AI account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Tools |
| --- | --- |
| Account & credits | `account_status`, `show_plans_and_credits` |
| Models & recipes | `list_models`, `estimate_generation_cost`, `list_creation_commands`, `get_creation_command` |
| Generation | `generate_image`, `generate_image_batch`, `generate_video`, `generate_video_batch`, `generate_audio`, `generate_music` |
| Uploads & tasks | `upload_file`, `get_generation_status`, `task_status`, `get_task_status` |
| Image editing | `remove_image_background`, `upscale_image` |
| Video editing | `upscale_video`, `remove_video_background`, `remove_video_subtitles`, `reframe_video`, `extend_video`, `edit_video`, `motion_control`, `swap_face` |
| Speech & translation | `transcribe_media`, `transcribe_media_batch`, `translate_video`, `list_voices`, `clone_voice` |
| Space & Elements | `space_list`, `space_create`, `space_add_assets`, `space_browse_assets`, `space_inspect_asset`, `element_list`, `element_create`, `element_update`, `element_link` |
| Director | `director_create_project`, `director_create_chapter`, `director_show`, `director_query`, `director_edit`, `director_patch`, `director_export` |

Pollo AI documents these tools in its plugin skills; the server may offer more. The hosted server is the source of truth for tool names and schemas; see [Pollo AI's plugin repository](https://github.com/polloaiofficial/antigravity-plugin) for the current list. Call `account_status` as a read-only smoke test after connecting; it returns your remaining credits.

## Notes

- Generation and edit tools spend the same credits you use on pollo.ai. Call `estimate_generation_cost` with the exact input you plan to submit, and confirm the number before a large batch or a video run.
- Model IDs, input fields, aspect ratios, durations, and limits change. Have the agent read them from `list_models` rather than from memory.
- Generation tools return a `taskId` right away. The agent polls `get_generation_status` every few seconds until the result is ready; videos take longer than images.
- Local files must go through `upload_file` first to get a Pollo URL. Raw file paths are not accepted as model inputs.
- `director_export` takes a unique `requestId` and a `chapterId`; poll `get_task_status` with `taskType: "director_export"` for progress.
- If a run fails for insufficient credits, the balance has not changed. Use `show_plans_and_credits` or top up on pollo.ai.
- Revoke access by disconnecting the plugin.

## Docs

- Pollo AI MCP guide: https://pollo.ai/mcp
- Pollo AI Cursor plugin repository: https://github.com/polloaiofficial/cursor-plugin
- Server URL: https://mcp.pollo.ai/mcp

Logo is the official logo published in Pollo AI's `polloaiofficial/cursor-plugin` repository on GitHub (`assets/logo.png`).

## License

MIT
