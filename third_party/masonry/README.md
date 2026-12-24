# Masonry

Cursor plugin that connects agents to [Masonry](https://masonry.so) through Masonry's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make AI videos in your own Masonry workspace: short reels for TikTok, Reels and Shorts, UGC-style product ads, one consistent character across a series, captioned shorts cut from your own long videos, Masonry's viral video templates by name, voiceovers and music, plus images.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Masonry**.
3. Click **Install**, then complete the Masonry sign-in prompt.

Or run `/add-plugin masonry` in chat.

## MCP

```json
{
  "mcpServers": {
    "masonry": {
      "type": "http",
      "url": "https://masonry.so/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Masonry sign-in at `masonry.so`. Masonry supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Masonry account.

## What agents can do

| Category | Tools |
| --- | --- |
| Images | `generate_image`, `remix_image`, `upscale_image`, `add_reference_image`, `start_product_shoot`, `choose_look` |
| Video | `generate_video`, `animate_image`, `edit_video`, `combine_clips`, `render_motion_graphics`, `clip_video`, `inspect_video`, `read_youtube_video`, `clip_youtube_video` |
| Audio | `generate_audio`, `transcribe_media`, `inspect_audio` |
| Media, characters, and creations | `add_media`, `list_characters`, `save_character`, `update_character`, `list_creations`, `check_generation` |
| Account and guidance | `get_credits`, `list_models`, `list_skills`, `read_skill`, `generation_guidance` |

## Docs

- Website: https://masonry.so
- Server URL: https://masonry.so/mcp

Logo is the Masonry logo from the vendor's plugin submission.

## License

MIT
