# Minds

Cursor plugin that connects agents to [Minds](https://getminds.ai/mcp/setup) through Minds's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build synthetic Audiences and run Studies for concept testing, message testing, and segment comparison with Minds.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Minds**.
3. Click **Install**, then complete the Minds sign-in prompt.

Or run `/add-plugin minds` in chat.

## MCP

```json
{
  "mcpServers": {
    "minds": {
      "type": "http",
      "url": "https://getminds.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Minds sign-in at `getminds.ai`. Minds supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Minds account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `manage_audience_support`, `create_study_plan`, `revise_study_plan`, `get_study_plan`, `start_study_run`, `resume_study_run`, `cancel_study_question`, `update_item`, `set_sharing`, `read_study_summary`, `refresh_study_summary`, `save_study_template`, `update_study_template`, `use_study_template`, `get_study_heatmap`, `start_study_heatmap`, `attach_study_audiences`, `request_study_answers`, `cancel_study_run`, `get_shared_mind_knowledge`, `create_study`, `ask_study`, `export_study`, `export_mind`, `export_audience`, `export_heatmap`, `list_studies`, `get_study_status`, `list_audiences`, `get_audience_limits`, `check_study_start_allowance`, `create_file_upload`, `create_audience_from_brief`, `get_audience_creation_progress`, `render_audience_review`, `render_study_plan`, `render_study_results`, `import_audience_sources`, `validate_audience`, `get_audience_validation`, `recalibrate_audience`, `list_formations`, `ask_audience`, `plan_study_questions`, `run_study_questions`, `list_research_methods`, `list_study_drafts`, `save_study_draft`, `list_study_templates`, `enterprise_use_cases`, `save_enterprise_use_case`, `delete_study_template`, `duplicate_audience`, `duplicate_study`, `manage_study_draft` |

## Docs

- Website: https://getminds.ai/mcp/setup
- Server URL: https://getminds.ai/mcp

Logo is the Minds logo from the vendor's plugin submission.

## License

MIT
