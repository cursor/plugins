# Magic Hour

Cursor plugin that connects agents to [Magic Hour](https://magichour.ai/mcp), the AI image, video, and audio generation platform, through Magic Hour's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Generate and edit images (headshots, upscaling, background removal, colorizing, face and head swaps, clothes changes, memes, QR codes, and GIFs); create video from text, images, or audio, with talking photos, spoken ads, lip sync, animation, restyling, translation, upscaling, subtitles, and face or character replacement; generate music and speech and clone voices; upload media, estimate credit costs, wait for and download finished projects, and delete projects in the signed-in Magic Hour account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Magic Hour**.
3. Click **Install**, then complete the Magic Hour sign-in prompt and approve access.

Or run `/add-plugin magic-hour` in chat.

In Grok Bot, open **Settings → Plugins**, install **Magic Hour**, and complete the same Magic Hour sign-in.

## MCP

```json
{
  "mcpServers": {
    "magic-hour": {
      "type": "http",
      "url": "https://mcp.magichour.ai/",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with dynamic client registration through Magic Hour sign-in. Cursor prompts for it when the plugin connects: sign in and choose **Allow**, so there is no API key or client ID to configure. Magic Hour's authorization server returns a Magic Hour API key as the access token, and each user signs in with their own Magic Hour account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Magic Hour account; a free account includes daily credits. Generations spend Magic Hour credits, model and resolution access depend on your plan, and free plans have shorter duration limits (for example 10 seconds for text-to-video and image-to-video at the time of writing).

## What agents can do

| Area | Tools |
| --- | --- |
| Account and credits | `get_account_info`, `list_saved_items`, `estimate_image`, `estimate_video`, `estimate_audio`, `create_credit_checkout`, `checkout_create` |
| Guidance and connectivity | `get_workflow_guide`, `ping` |
| Uploads | `get_upload_urls`, `upload_chatgpt_image`, `upload_chatgpt_media` |
| Face detection | `detect_faces`, `get_face_detection_results` |
| Images | `generate_image`, `edit_image`, `generate_headshot`, `upscale_image`, `remove_image_background`, `colorize_photo`, `edit_face_in_photo`, `swap_face_in_photo`, `swap_head_in_photo`, `place_person_in_scene`, `change_clothes_in_photo`, `create_meme`, `create_qr_code`, `create_gif_or_short_video` |
| Video | `create_video_from_text`, `create_video_from_image`, `create_video_from_audio`, `create_talking_photo`, `create_spoken_ad_video`, `create_lip_sync_video`, `create_animation`, `edit_video`, `restyle_video`, `translate_video`, `upscale_video`, `add_subtitles_to_video`, `replace_character_in_video`, `swap_face_in_video` |
| Audio | `generate_music`, `ai_voice_generator_create_audio`, `ai_voice_cloner_create_audio`, `voices_list` |
| Projects and results | `get_image_project`, `get_video_project`, `get_audio_project`, `wait_for_image_project`, `wait_for_video_project`, `wait_for_audio_project`, `fetch_image_download`, `fetch_video_download`, `fetch_audio_download`, `delete_image_project`, `delete_video_project`, `delete_audio_project` |

Magic Hour listed 58 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see [Magic Hour's MCP server repository](https://github.com/magichourhq/magic-hour-mcp) for the current list. Call `get_account_info` as a read-only smoke test after connecting; it returns the credit balance and plan for the connection (`ping` does not check authorization).

## Notes

- Creation tools start a background job that spends credits and return a project ID with the credits charged. The agent then calls the matching `wait_for_*_project` tool. A wait timeout is not a failure: resume with the same project ID instead of starting and paying for another job.
- `estimate_image`, `estimate_video`, and `estimate_audio` return the credit cost of a request without starting a project or spending credits.
- `create_credit_checkout` and `checkout_create` return a checkout link for a credit purchase. Nothing is charged until you complete the checkout.
- `delete_image_project`, `delete_video_project`, and `delete_audio_project` delete the project and its output and cannot be undone.
- The hosted server never reads local file paths. For local files, the agent calls `get_upload_urls`, uploads the bytes to the returned URL, and passes the returned `file_path` to the creation tool. `upload_chatgpt_image` and `upload_chatgpt_media` take files attached in other chat apps and are not needed in Cursor.
- Use signed download URLs exactly as returned; shortening them or changing the query breaks the signature.
- Use face swap, lip sync, talking photo, voice cloning, and similar tools only with your own likeness or voice, or content you are authorized to use.
- Technical failures generally return credits; completed results you don't like do not.
- Revoke access by disconnecting the plugin, and delete the API key the sign-in created in the Magic Hour Developer Hub.

## Docs

- Magic Hour MCP: https://magichour.ai/mcp
- MCP client setup guide: https://docs.magichour.ai/integration/model-context-protocol
- Magic Hour MCP server repository: https://github.com/magichourhq/magic-hour-mcp
- Server URL: https://mcp.magichour.ai/

Logo is the official logo published in Magic Hour's `magichourhq/magic-hour-grok-plugin` repository on GitHub (`assets/logo.png`).

## License

MIT
