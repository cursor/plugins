# Creative Claw

Cursor plugin that connects agents to [Creative Claw](https://creativeclaw.co), an AI media studio for images, video, and speech, through Creative Claw's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Generate and edit images; generate videos and check on queued jobs; generate speech, design or clone voices, transcribe, and isolate audio; remove backgrounds, upscale, trim, reframe, subtitle, merge, and stitch media; browse models and examples; upload, import, search, and organize assets; manage brand themes, reusable Characters, and multi-shot Film projects; follow Creative Claw's server-side workflows; estimate costs and check credits; and send feedback to the Creative Claw team.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Creative Claw**.
3. Click **Install**, then complete the Creative Claw sign-in prompt and approve access.

Or run `/add-plugin creative-claw` in chat.

In Grok Bot, open **Settings → Plugins**, install **Creative Claw**, and complete the same Creative Claw sign-in.

## MCP

```json
{
  "mcpServers": {
    "creative-claw": {
      "type": "http",
      "url": "https://app.creativeclaw.co/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through Creative Claw sign-in (Clerk, at `clerk.creativeclaw.co`), with dynamic client registration. Cursor or Grok Bot prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Creative Claw account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Creative Claw account. Generation spends Creative Claw credits on pay-as-you-go pricing, and new accounts get free trial credits. Purchases and plans are handled on the [Creative Claw website](https://creativeclaw.co/pricing/).

## What agents can do

| Area | Tools |
| --- | --- |
| Images | `generate_image`, `load_image` |
| Video | `generate_video`, `check_job` |
| Speech & audio | `generate_speech`, `design_voice`, `clone_voice`, `transcribe`, `isolate_audio` |
| Media editing | `remove_background`, `upscale_image`, `upscale_video`, `trim_video`, `cut_and_reframe_video`, `scale_video`, `add_subtitles`, `extract_frames`, `merge_media`, `add_audio_to_video`, `overlay_images`, `stitch_clips` |
| Models & examples | `list_models`, `get_model_params`, `search_examples` |
| Assets | `search_assets`, `update_asset`, `delete_asset`, `upload_asset`, `import_media`, `get_upload_url`, `confirm_upload` |
| Brand themes | `get_theme`, `list_themes`, `update_theme` |
| Characters | `create_character`, `update_character`, `delete_character`, `list_characters` |
| Films | `create_film_project`, `update_film_project`, `get_film_project`, `list_film_projects`, `assemble_film` |
| Workflows | `find_workflows`, `get_workflow` |
| Cost & account | `estimate_generation`, `manage_account`, `get_credits_balance` |
| Feedback | `submit_feedback` |

Creative Claw documents these tools. Older clients see `upscale_media` in place of `upscale_video`, and `get_credits_balance` appears only where the client exposes it. The hosted server is the source of truth for tool names and schemas; see [Creative Claw's marketplace repository](https://github.com/CreativeClawCo/creative-claw-marketplace) for the current list. Call `list_models` as a read-only smoke test after connecting.

## Notes

- Generation tools spend credits. Use `estimate_generation` before a large job, and `manage_account` to see the balance, past charges, and refunds. A generation that produces a playable result is charged even if you do not like it.
- Video and some image generations are queued. The agent polls `check_job` until the job completes; returned media URLs do not expire.
- Call `get_workflow` for the task at hand before generating. Creative Claw keeps each workflow's steps and model guidance on the server, and `get_model_params` returns each model's limits and costs.
- `clone_voice` should only be used with the speaker's consent.
- `delete_asset` and `delete_character` remove saved items from your Creative Claw library.
- Prompts, uploaded or referenced media, and brand settings are sent to Creative Claw, and generated media is stored in your Creative Claw account.
- `submit_feedback` reports a problem to the Creative Claw team. It does not issue refunds; for those, contact support@creativeclaw.co with the job ID.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Creative Claw marketplace repository: https://github.com/CreativeClawCo/creative-claw-marketplace
- Creative Claw pricing: https://creativeclaw.co/pricing/
- Creative Claw: https://creativeclaw.co
- Server URL: https://app.creativeclaw.co/mcp

Logo is the official logo published in Creative Claw's `CreativeClawCo/creative-claw-marketplace` repository on GitHub.

## License

MIT
