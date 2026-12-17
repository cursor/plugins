# Affogato AI

Cursor plugin that connects agents to [Affogato AI](https://affogato.ai) through Affogato AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Affogato is a creative studio for AI images, video and audio. Describe what you want and Affogato makes it: images from a prompt, image edits, short videos from a prompt or an image, voiceovers in library voices, and product photos placed into ad scenes. It gives access to 120+ image, video and audio models through one account, and everything is saved to your Affogato library. Requires an Affogato account; generations use the credits of the connected workspace.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Affogato AI** and click Install.
3. Complete the Affogato AI sign-in prompt.

Or run `/add-plugin affogato-ai`.

## MCP

```json
{
  "mcpServers": {
    "affogato-ai": {
      "type": "http",
      "url": "https://api.affogato.ai/mcp"
    }
  }
}
```

Affogato AI supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Affogato AI account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Models and prompts | List models, read one model's parameters and pricing, estimate credits without charging, and improve a short prompt. | `list_models`, `get_model`, `estimate_cost`, `enhance_prompt` |
| Generations | Start a generation with any catalog model or a talking-head or lipsync workflow, check or wait on its status, list recent generations, and cancel one. | `generate`, `start_generation_workflow`, `get_generation`, `wait_for_generation`, `list_generations`, `cancel_generation` |
| Images | Make images from a prompt, edit or combine images, and create headshots, fashion try-ons and product ad photos. | `generate_image`, `edit_image`, `headshot`, `try_on`, `product_shot` |
| Video | Make clips from a prompt, an image, saved characters or references, build talking heads, sync lips to audio, swap the cast in a clip, and create product video ads. | `generate_video`, `image_to_video`, `character_to_video`, `reference_to_video`, `talking_head_keyframe`, `talking_head_video`, `lipsync`, `cast_swap`, `product_film` |
| Audio | Turn text into speech and list the library voices. | `text_to_speech`, `list_voices` |
| Styles and characters | List headshot styles, talking-head sets, product scene templates and saved characters. | `list_headshot_styles`, `list_talking_head_sets`, `list_product_templates`, `list_characters` |
| Files | Get an upload link for the user, read what they uploaded, import a public media URL, and list the workspace library. | `request_upload`, `get_upload`, `upload_file`, `list_files` |
| Account | Read the connected workspace and its credits, and switch to another workspace the user belongs to. | `get_account`, `switch_workspace` |
| AI detection | Check whether a photo or video was made with AI. | `check_ai_image`, `check_ai_video` |

## Docs

- Website: https://affogato.ai
- Server URL: https://api.affogato.ai/mcp

Logo is the Affogato AI logo from the vendor's plugin submission.

## License

MIT
