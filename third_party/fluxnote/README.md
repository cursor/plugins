# FluxNote

Cursor plugin that connects agents to [FluxNote](https://fluxnote.io) through FluxNote's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make videos, images, music and voiceovers from your AI assistant, on your own FluxNote account. Ask for a faceless video, an AI clip, a lip-synced avatar, a voiceover or an audiobook. The assistant estimates the credit cost first, creates it, and returns a link to the finished file. It can also schedule and publish posts to your connected social accounts.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **FluxNote**.
3. Click **Install**, then complete the FluxNote sign-in prompt.

Or run `/add-plugin fluxnote` in chat.

## MCP

```json
{
  "mcpServers": {
    "fluxnote": {
      "type": "http",
      "url": "https://api.fluxnote.io/mcp"
    }
  }
}
```

FluxNote supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own FluxNote account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account, credits and brand profile | `brand_profile_from_url`, `get_account`, `get_analytics`, `get_brand_profile`, `get_credits`, `get_options`, `get_profile`, `list_accounts`, `update_brand_profile` |
| Video, clips and editing | `cancel_video_batch`, `caption_video`, `create_ad`, `create_clip`, `create_clips_project`, `create_dialogue_video`, `create_lipsync`, `create_recast`, `create_ugc_ad`, `create_ugc_video`, `create_video`, `create_video_batch`, `create_video_effect`, `delete_video`, `edit_video`, `estimate_ai_video`, `estimate_video`, `estimate_video_batch`, `export_clip`, `extend_video`, `get_ad`, `get_clip_export`, `get_clips_project`, `get_dialogue_video`, `get_generation`, `get_operation`, `get_recast`, `get_video`, `get_video_batch`, `list_clips_projects`, `list_ugc_characters`, `list_video_batches`, `list_video_edit_models`, `list_videos`, `quote_clips`, `set_video_thumbnail`, `start_clips`, `update_video_title` |
| Images, slideshows and assets | `check_slideshow`, `create_image`, `create_slideshow`, `create_ugc_photo`, `edit_image`, `get_asset`, `get_slideshow`, `import_asset`, `list_slideshow_templates`, `slideshow_insights`, `upscale_image` |
| Audio, music, voiceovers and audiobooks | `create_audiobook`, `create_music`, `create_voiceover`, `get_audiobook`, `get_dialogue_audio`, `list_my_voices`, `list_voices`, `prepare_dialogue_audio`, `save_voice` |
| Broadcast episodes and autopilot series | `create_broadcast_episode`, `create_series`, `delete_series`, `generate_series_episode`, `get_broadcast_episode`, `get_broadcast_job`, `get_episode_captions`, `get_series`, `get_series_allowance`, `list_broadcast_kits`, `list_series`, `list_series_episodes`, `post_series_episode`, `preview_next_topic`, `quote_broadcast_episode`, `render_broadcast_episode`, `skip_next_topic`, `update_episode_captions`, `update_series` |
| Social scheduling and publishing | `cancel_post`, `get_calendar`, `get_post`, `publish_post`, `schedule_post` |

## Docs

- Website: https://fluxnote.io
- Server URL: https://api.fluxnote.io/mcp

Logo is the FluxNote logo from the vendor's plugin submission.

## License

MIT
