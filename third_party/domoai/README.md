# DomoAI

Cursor plugin that connects agents to [DomoAI](https://www.domoai.app) through DomoAI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make videos, animations and images with DomoAI.

## Install

Open Cursor Settings -> Plugins, search for DomoAI, click Install, and complete the sign-in prompt. You can also run `/add-plugin domoai`.

## MCP

```json
{
  "mcpServers": {
    "domoai": {
      "type": "http",
      "url": "https://api.domoai.app/mcp"
    }
  }
}
```

DomoAI supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

### Video and animation generation

| Tool | Description |
| --- | --- |
| `create` | Create a new media generation job |
| `animate` | Animate source media |
| `text_to_video` | Generate a video from a text prompt |
| `video_to_video` | Transform an existing video |
| `frames_to_video` | Generate a video from frames |
| `reference_to_video` | Generate a video using reference inputs |
| `talking_avatar` | Generate a talking avatar video |
| `video_upscale` | Upscale a video |

### Image and audio generation

| Tool | Description |
| --- | --- |
| `text_to_image` | Generate an image from a text prompt |
| `image_editing` | Edit an existing image |
| `image_upscale` | Upscale an image |
| `text_to_speech` | Generate speech audio from text |

### Planning, status and account

| Tool | Description |
| --- | --- |
| `plan_creation` | Plan a media creation workflow |
| `list_capabilities` | List available DomoAI capabilities |
| `list_templates` | List available templates |
| `list_generations` | List previous generations |
| `get_generation_status` | Check the status of a generation job |
| `show_generation_result` | Retrieve the result of a completed generation |
| `get_balance` | Check account credit balance and plan |

### Voices, files and preferences

| Tool | Description |
| --- | --- |
| `list_voices` | List available voices |
| `delete_voice` | Delete a saved voice |
| `start_upload_file` | Start uploading a file |
| `create_upload_link` | Create an upload link for a file |
| `complete_upload_file` | Complete a file upload |
| `get_uploaded_files` | List uploaded files |
| `move` | Move media or assets |
| `get_preferences` | Get current user preferences |
| `set_preferences` | Update user preferences |
| `clear_preferences` | Clear saved preferences |

## Docs

- Website: https://www.domoai.app
- MCP server: https://api.domoai.app/mcp

Logo is the DomoAI logo from the vendor's plugin submission.

## License

MIT
