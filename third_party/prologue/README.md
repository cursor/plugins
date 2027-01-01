# Prologue

Cursor plugin that connects agents to [Prologue](https://prologue.ai) through Prologue's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create and manage creative production from a chat. Sign in with your Prologue account to write scripts and briefs, turn a script into a storyboard, and generate images, video, music, voice-overs and sound effects. You can also search your media library and track or cancel generation jobs. Credits come from your Prologue account or your organization's wallet.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Prologue**.
3. Click **Install**, then complete the Prologue sign-in prompt.

Or run `/add-plugin prologue` in chat.

## MCP

```json
{
  "mcpServers": {
    "prologue": {
      "type": "http",
      "url": "https://prologue.ai/api/mcp"
    }
  }
}
```

Prologue supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own Prologue account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account and projects | `get_account_status`, `list_projects`, `create_project`, `setup_new_project`, `define_project_kind`, `get_project_state`, `get_project_assets`, `get_project_changes`, `read_project_context`, `update_project_context`, `open_in_prologue`, `create_project_version`, `compare_project_versions`, `restore_project_version` |
| Scripts and storyboards | `analyze_brief`, `upsert_project_script`, `read_script`, `create_storyboard`, `storyboard_breakdown`, `get_storyboard`, `patch_storyboard`, `get_shot`, `write_shot_video_prompts`, `open_shot_video_prompts` |
| Elements and style | `create_visual_style`, `create_element`, `update_element`, `delete_element`, `upsert_elements`, `detect_elements`, `get_element`, `get_element_usage`, `get_element_schema`, `bind_elements_to_shots` |
| Timeline and production | `lay_out_timeline`, `get_timeline`, `patch_timeline`, `preflight_production`, `get_production_plan`, `prepare_generation_batch`, `launch_generation_batch`, `get_operation_status`, `get_recent_operations` |
| Generation | `generate`, `create_video_from_idea`, `create_image`, `edit_image`, `create_music`, `create_voiceover`, `create_sound_effect`, `enhance_prompt`, `write_image_restyle_prompt`, `resolve_generation_context`, `get_job`, `get_video_job`, `cancel_job` |
| Models | `list_models`, `get_model_schema`, `get_model_pricing`, `recommend_model`, `compare_model_settings`, `open_model_settings` |
| Media library | `upload_project_images`, `upload_file`, `search_library`, `show_media`, `inspect_media`, `inspect_video`, `analyze_media`, `review_generated_media`, `set_favorite`, `update_media_prompt`, `delete_media` |
| Docs and skills | `search_documentation`, `list_skills`, `get_skill` |

## Docs

- Website: https://prologue.ai
- Server URL: https://prologue.ai/api/mcp

Logo is the Prologue logo from the vendor's plugin submission.

## License

MIT
