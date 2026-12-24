# Kling AI

Cursor plugin that connects agents to [Kling AI](https://kling.ai/) through Kling AI's official Global remote [Model Context Protocol](https://modelcontextprotocol.io/) server (`https://kling.ai/mcp/plugin`).

Create images, videos, and audio works directly from Cursor and Grok Bot, manage Elements and saved voices, use motion control, and track asynchronous generation tasks.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Kling AI**.
3. Click **Install**, then sign in with your Kling AI Global account via OAuth.

Or run `/add-plugin kling-ai` in chat.

## MCP

```json
{
  "mcpServers": {
    "kling-ai": {
      "type": "http",
      "url": "https://kling.ai/mcp/plugin"
    }
  }
}
```

Kling AI supports OAuth 2.1 sign-in on `https://kling.ai/mcp/plugin`; no API key or local process is required. Each user authorizes with their own Kling AI Global account, and generation tool calls consume account credits when submitted.

## Capabilities

- **Image generation & editing**: `text_to_image`, `image_to_image`
- **Video generation & motion**: **Kling 4.5 Preview** (`kling-video-v4_5_preview`, 3–45s multi-cut shots, 16K-token prompt adherence, 480p Draft → 1080p lossless upgrade via `draft_to_final_video`) and **Kling 4.0** across `text_to_video`, `image_to_video`, `omni_ref_video`, `motion_control`, and `draft_to_final_video`
- **Audio generation & editing**: **Kling Audio 1.0** (`text_to_audio`, `audio_edit`, plus native audio cues in 4.5 Preview)
- **Assets, voices, Elements & task tracking**: `element_create`, `element_list`, `element_get`, `element_update`, `element_delete`, `voice_create`, `voice_list`, `voice_update`, `voice_delete`, `motion_library_list`, `file_upload`, `skill_catalog`, `query_tasks`, `who_am_i`, `query_membership_and_credits`

## Docs

- Official MCP Guide: https://kling.ai/app/mcp/guide
- Website: https://kling.ai/
- Full Cursor Plugin & Skills Repo: https://github.com/klingai-tech/cursor-plugin
- Server URL: https://kling.ai/mcp/plugin

## License

MIT
