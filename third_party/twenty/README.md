# Twenty

Cursor plugin that connects agents to [Twenty](https://twenty.com) through Twenty's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Twenty is the #1 open-source CRM. This plugin lets you search, create and update your CRM records (companies, people, opportunities, tasks, notes and custom objects) from chat, with the same permissions you have in Twenty. Sign in with your Twenty account over OAuth; no API key needed.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Twenty**.
3. Click **Install**, then complete the Twenty sign-in prompt.

Or run `/add-plugin twenty` in chat.

## MCP

```json
{
  "mcpServers": {
    "twenty": {
      "type": "http",
      "url": "https://api.twenty.com/mcp"
    }
  }
}
```

Twenty supports dynamic client registration over OAuth, so there is no client ID or API key to configure. Each person signs in with their own Twenty account.

## What agents can do

| Category | Tools |
| --- | --- |
| Records | `check_record_access`, `create_records`, `delete_records`, `destroy_records`, `find_records`, `group_records`, `merge_records`, `restore_records`, `search_records`, `update_record`, `update_records`, `upsert_records` |
| Record sharing | `get_record_sharing`, `set_record_private`, `share_record`, `unshare_record` |
| Data model | `get_workspace_schema`, `list_objects`, `create_objects`, `update_objects`, `delete_object`, `list_fields`, `create_fields`, `update_fields`, `delete_field`, `list_related_record_paths`, `upsert_related_record_path` |
| Validation rules and formulas | `list_validation_rules`, `create_validation_rule`, `update_validation_rule`, `delete_validation_rule`, `validate_validation_rule_expression`, `validate_formula_expression` |
| Views | `list_views`, `get_view`, `get_view_query_parameters`, `save_view`, `delete_view` |
| Dashboards and page layouts | `list_dashboards`, `get_dashboard`, `create_complete_dashboard`, `duplicate_dashboard`, `list_record_page_layouts`, `create_page_layout_tab`, `update_page_layout_tab`, `get_page_layout_widget`, `create_page_layout_widget`, `update_page_layout_widget`, `delete_page_layout_widget` |
| Navigation | `list_navigation_menu_items`, `create_navigation_menu_item`, `update_navigation_menu_item`, `delete_navigation_menu_item` |
| Front components | `list_front_components`, `get_front_component_draft`, `get_front_component_ui_docs`, `preview_front_component`, `place_front_component`, `publish_front_component` |
| Workflows | `list_workflows`, `get_workflow`, `save_workflow`, `update_workflow`, `duplicate_workflow`, `discard_workflow_draft`, `delete_workflow`, `run_workflow`, `list_workflow_runs`, `get_workflow_run`, `update_workflow_run`, `list_workflow_logic_functions` |
| Email and calendar | `list_connected_accounts`, `draft_email`, `send_email`, `create_calendar_event` |
| Campaigns and message lists | `save_campaign`, `send_campaign`, `cancel_campaign`, `list_campaign_suppressions`, `create_campaign_suppression`, `delete_campaign_suppression`, `list_unsubscribe_topics`, `save_unsubscribe_topic`, `delete_unsubscribe_topic`, `create_message_list_members`, `duplicate_message_list` |
| Roles and permissions | `list_roles`, `create_role`, `update_role`, `delete_role`, `assign_role_to_workspace_member`, `set_object_permissions`, `set_permission_flags`, `set_row_level_permission_rules`, `upsert_field_permissions` |
| Workspace members | `invite_workspace_members`, `list_workspace_invitations`, `revoke_workspace_invitation`, `remove_workspace_member` |
| Files | `create_file_upload`, `complete_file_upload`, `read_file` |
| Webhooks | `list_webhooks`, `create_webhook`, `update_webhook`, `delete_webhook` |
| Applications and marketplace | `list_applications`, `install_application`, `uninstall_application`, `update_application_variable`, `search_marketplace` |
| Skills and help | `list_skills`, `get_skill`, `load_skills`, `create_skill`, `update_skill`, `delete_skill`, `search_help_center` |

## Docs

- Website: https://twenty.com
- Server URL: https://api.twenty.com/mcp

Logo is the Twenty logo from the vendor's plugin submission.

## License

MIT
