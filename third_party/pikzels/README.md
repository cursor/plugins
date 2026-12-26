# Pikzels

Cursor plugin that connects agents to [Pikzels](https://pikzels.com) through Pikzels's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create, edit, recreate, upscale, face-swap, and score YouTube thumbnails with saved Personas and Styles, generate channel-matched titles, and manage projects, repackages, and A/B test drafts in Pikzels.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Pikzels**.
3. Click **Install**, then complete the Pikzels sign-in prompt.

Or run `/add-plugin pikzels` in chat.

## MCP

```json
{
  "mcpServers": {
    "pikzels": {
      "type": "http",
      "url": "https://api.pikzels.com/mcp"
    }
  }
}
```

Each user signs in with their own Pikzels account via OAuth, so there is no API key to configure.

## What agents can do

| Category | Tools |
| --- | --- |
| Thumbnails | `thumbnail_generate`, `thumbnail_edit`, `thumbnail_recreate`, `thumbnail_redo`, `thumbnail_repackage`, `thumbnail_face_swap`, `thumbnail_upscale`, `thumbnail_import`, `thumbnail_score`, `thumbnail_feedback`, `thumbnail_download_url`, `image_upload` |
| Titles and prompts | `title_generate`, `prompt_enhance` |
| Personas and Styles | `persona_list`, `persona_create`, `style_list`, `style_create`, `pikzonality_update`, `pikzonality_delete`, `pikzonality_folder_create`, `pikzonality_folder_rename`, `pikzonality_folder_delete` |
| Channels | `channel_get`, `channel_generation_defaults`, `channel_mode_update`, `channel_settings_update`, `channel_persona_list`, `channel_persona_add`, `channel_style_create` |
| A/B tests | `ab_test_list`, `ab_test_get`, `ab_test_end`, `ab_test_draft_open`, `ab_test_draft_update`, `ab_test_draft_discard`, `ab_test_option_library`, `ab_test_option_generate`, `ab_test_option_set`, `ab_test_option_remove`, `ab_test_thumbnail_upload`, `ab_test_thumbnail_extend` |
| Projects and chats | `project_list`, `project_create`, `project_update`, `project_delete`, `chat_list`, `chat_get`, `chat_update`, `chat_delete` |
| Videos, packages, and reviews | `video_get`, `package_get`, `review_list`, `approval_reject` |
| Account and help | `account_get`, `account_update_settings`, `help_lookup`, `feedback_send` |

## Docs

- Website: https://pikzels.com
- Server URL: https://api.pikzels.com/mcp

Logo is the Pikzels logo from the vendor's plugin submission.

## License

MIT
