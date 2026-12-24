# DaVinci AI

Cursor plugin that connects agents to [DaVinci AI](https://davinci.ai) through DaVinci AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create images, videos, speech and music right from chat with 50+ AI models in one place, including Seedance, Veo, Kling and Flux. Turn an image into a video, extend, edit or upscale a clip, dub it into another language, or generate a voiceover or a soundtrack. Sign in with your DaVinci AI account; generations use your DaVinci AI credits.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **DaVinci AI**.
3. Click **Install**, then complete the DaVinci AI sign-in prompt.

Or run `/add-plugin davinci-ai` in chat.

## MCP

```json
{
  "mcpServers": {
    "davinci-ai": {
      "type": "http",
      "url": "https://mcp.davinci.ai/mcp"
    }
  }
}
```

DaVinci AI supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own DaVinci AI account.

## What agents can do

### Images & Video

| Tool | Description |
| --- | --- |
| `generate_image` | Generate an image from a prompt |
| `generate_image_batch` | Generate several images in one batch |
| `generate_video` | Generate a video from a prompt or image |
| `generate_video_batch` | Generate several videos in one batch |
| `modify_video` | Edit an existing video |
| `extend_video` | Extend a video clip |
| `upscale_video` | Upscale a video to a higher resolution |
| `change_video_camera` | Change the camera movement or angle of a video |
| `change_video_lighting` | Change the lighting of a video |

### Speech & Music

| Tool | Description |
| --- | --- |
| `generate_voice` | Generate a voiceover from text |
| `generate_voice_batch` | Generate several voiceovers in one batch |
| `generate_music` | Generate music or a soundtrack |
| `dubbing` | Dub a video into another language |
| `list_voices` | List available voices |

### Media & Jobs

| Tool | Description |
| --- | --- |
| `media_upload` | Upload a media file |
| `media_upload_widget` | Open the media upload widget |
| `media_import_url` | Import media from a URL |
| `media_view` | View a media item |
| `job_status` | Check the status of a generation job |
| `jobs_wait` | Wait for generation jobs to finish |
| `show_generation_by_ids` | Show generations by ID |

### Models, Workflows & Account

| Tool | Description |
| --- | --- |
| `list_models` | List available AI models |
| `get_preset_instructions` | Get instructions for a preset |
| `get_workflow_instructions` | Get instructions for a workflow |
| `get_workflow_batch_file` | Get the batch file for a workflow |
| `balance` | Check the DaVinci AI credit balance |
| `show_plans_and_credits` | Show plans and credit options |

## Docs

- Website: https://davinci.ai
- Server URL: https://mcp.davinci.ai/mcp

Logo is the DaVinci AI logo from the vendor's plugin submission.

## License

MIT
