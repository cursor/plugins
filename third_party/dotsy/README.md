# Dotsy

Cursor plugin that connects agents to [Dotsy](https://dotsy.ai) through Dotsy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build and publish websites from chat. Dotsy turns a prompt into a live, hosted site you can edit and publish.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Dotsy**.
3. Click **Install**, then complete the Dotsy sign-in prompt.

Or run `/add-plugin dotsy` in chat.

## MCP

```json
{
  "mcpServers": {
    "dotsy": {
      "type": "http",
      "url": "https://mcp.dotsy.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Dotsy sign-in at `mcp.dotsy.ai`. Dotsy supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Dotsy account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `create_site`, `get_site`, `update_brief`, `get_plan`, `get_analytics`, `set_analytics_provider`, `get_custom_code`, `set_custom_code`, `set_site_icon`, `update_site`, `rename_site`, `publish_site`, `get_site_tasks`, `get_draft_status`, `review_changes`, `discard_drafts`, `delete_site`, `bulk_put_content`, `get_site_manifest`, `find_replace`, `search_content`, `graduate_site`, `apply_changeset`, `import_site_from_url`, `get_structure_status`, `structure_site_analyze`, `structure_site_apply`, `get_structure_result`, `adapt_site_analyze`, `adapt_site_apply`, `adapt_site_revert`, `get_adapt_status`, `list_content`, `get_content`, `put_content`, `stage_content_chunk`, `patch_content`, `batch_patch_content`, `delete_content`, `rename_content`, `put_post`, `inspect_collection`, `list_collections`, `update_collection`, `new_post_template`, `get_collection_schema`, `put_collection_schema`, `set_item_status`, `get_board`, `list_votes`, `remove_votes`, `list_suggestions`, `moderate_suggestion`, `add_idea`, `list_ideas`, `infer_collection_schema`, `reindex_collection`, `preview_page`, `verify_page`, `preflight_site`, `start_edit_session`, `get_site_outline`, `share_section`, `detach_section`, `get_route`, `put_route`, `patch_route`, `rename_page`, `delete_route`, `list_goals`, `put_goals`, `estimate_test`, `start_test`, `promote_experiment`, `delete_draft_test`, `set_experiment_note`, `get_menu`, `put_menu_item`, `delete_menu_item`, `reorder_menu`, `get_menu_doc`, `put_menu_doc`, `list_assets`, `get_asset`, `bulk_put_assets`, `delete_asset`, `optimize_assets`, `speed_compare`, `translate_page`, `start_site`, `claim_site`, `list_skills`, `get_skill`, `submit_feedback`, `get_activity`, `list_versions`, `restore_version`, `undo_publish`, `revert_change`, `get_account_context`, `report_bug`, `get_report`, `reply_to_report`, `get_popups`, `put_popup`, `delete_popup`, `get_integrations`, `put_integration`, `delete_integration`, `add_custom_domain`, `get_custom_domain_connect`, `reapply_custom_domain_oauth`, `refresh_custom_domain`, `wait_for_custom_domain`, `set_primary_custom_domain`, `list_custom_domains`, `set_up_bare_domain`, `remove_custom_domain`, `list_form_submissions`, `form_recipients`, `get_form_submission`, `list_notifications`, `mark_notifications_read`, `list_my_sites`, `list_pages`, `edit_page`, `get_site_build_progress` |

## Docs

- Website: https://dotsy.ai
- Server URL: https://mcp.dotsy.ai/mcp

Logo is the Dotsy logo from the vendor's plugin submission.

## License

MIT
