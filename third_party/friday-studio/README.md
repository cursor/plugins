# Friday Studio

Cursor plugin that connects agents to [Friday Studio](https://fridaystudio.io) through Friday Studio's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Generate images, video, and audio with Friday Studio. Compare available models, get a credit quote before starting, and track approved generations in your connected Studio account or workspace.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Friday Studio**.
3. Click **Install**, then complete the Friday Studio sign-in prompt.

Or run `/add-plugin friday-studio` in chat.

## MCP

```json
{
  "mcpServers": {
    "friday-studio": {
      "type": "http",
      "url": "https://mcp.fridaystudio.io/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Friday Studio sign-in at `mcp.fridaystudio.io`. Friday Studio supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Friday Studio account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account & Workspaces | `get_studio_account`, `get_studio_billing_summary`, `get_capabilities`, `list_accessible_workspaces`, `get_brand_kit`, `list_brand_kits`, `report_tool_problem`, `submit_moderation_feedback` |
| Models, Contexts & Catalog | `get_generation_catalog`, `get_generation_context`, `list_generation_contexts`, `get_generation_model`, `get_media_capabilities`, `get_media_guidance`, `get_media_model`, `get_media_preset`, `list_media_presets`, `search_voices` |
| Generations & Media | `request_generation`, `start_generation`, `get_generation_request`, `get_generation_result`, `get_generation_reference`, `prepare_generation_reference`, `list_generation_history`, `show_generation`, `show_generations`, `request_media_operation`, `start_media_operation`, `cancel_media_operation`, `get_media_operation`, `get_media_result`, `list_media_operations`, `list_media_history`, `show_media_operation`, `get_media_asset`, `list_media_assets`, `init_media_upload`, `get_media_upload`, `complete_media_upload`, `import_media_reference`, `capture_last_frame` |
| Workflows, Characters & Runs | `create_workflow`, `get_workflow`, `list_workflows`, `save_workflow_version`, `validate_workflow_graph`, `request_workflow_run`, `create_character`, `get_character`, `list_characters`, `request_character_version`, `save_character_version`, `request_ad_run`, `request_product_ad`, `request_multishot_video`, `start_run`, `get_run`, `get_run_result`, `show_run`, `answer_run`, `message_run`, `cancel_run` |

## Docs

- Website: https://fridaystudio.io
- Server URL: https://mcp.fridaystudio.io/mcp

Logo is the Friday Studio logo from the vendor's plugin submission.

## License

MIT
