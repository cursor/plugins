# Supered

Cursor plugin that connects agents to [Supered](https://supered.io) through Supered's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Supered brings your team's sales playbook and Supered rules into your AI. Ask how to handle an objection or what qualifies a deal and get the matching section of your team's playbook. See which HubSpot, Salesforce or Pipedrive records break your rules, why a specific record is flagged and how to fix it, and run your team's routines, like a weekly pipeline review.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Supered**.
3. Click **Install**, then complete the Supered sign-in prompt.

Or run `/add-plugin supered` in chat.

## MCP

```json
{
  "mcpServers": {
    "supered": {
      "type": "http",
      "url": "https://app.supered.io/mcp"
    }
  }
}
```

Supered supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Supered account.

## What agents can do

| Category | Tools |
| --- | --- |
| Action plans | `action_plan`, `action_plan_convert_to_template`, `action_plan_create`, `action_plan_create_instance_from_template`, `action_plan_phase_create`, `action_plan_phase_update`, `action_plan_roles`, `action_plan_section_create`, `action_plan_section_update`, `action_plan_set_assignments`, `action_plan_task_create`, `action_plan_task_update`, `action_plan_update`, `action_plans`, `assigned_action_plans` |
| Announcements and quizzes | `announcement`, `announcement_create`, `announcement_update`, `announcements`, `quiz_create`, `quiz_submissions`, `quiz_update` |
| Audits | `audit_run`, `audit_run_create`, `audit_run_usage`, `audit_runs`, `audit_template`, `audit_template_create`, `audit_template_delete`, `audit_template_update`, `audit_template_use`, `audit_templates`, `auditable_object_types`, `auditable_relationships`, `data_audit`, `data_audits` |
| Playbooks, collections and content | `collection`, `collection_create`, `collection_section_create`, `collection_section_delete`, `collection_section_update`, `collection_sections`, `collection_update`, `collections`, `content`, `content_create`, `content_experts_update`, `content_folder`, `content_folder_create`, `content_folder_update`, `content_folders`, `content_update`, `contents`, `guide`, `guide_action_image`, `help_center_card`, `help_center_search`, `packages`, `page_trigger`, `page_trigger_create`, `page_trigger_update`, `page_triggers`, `search_collectionable_chunks` |
| Process boards and streaks | `board_streak_rollup`, `composite_process_board`, `composite_process_board_entry_create`, `composite_process_board_entry_delete`, `composite_process_board_streak_stats`, `composite_process_board_update`, `composite_process_boards`, `my_board_streaks`, `process_board`, `process_board_analytics`, `process_board_condition_create`, `process_board_condition_delete`, `process_board_create`, `process_board_record_reevaluate`, `process_board_records`, `process_board_streak_stats`, `process_board_sync_create`, `process_board_syncs`, `process_board_update`, `process_boards`, `process_boards_analytics`, `process_boards_mutate`, `process_boards_query`, `process_boards_reload`, `show_process_boards` |
| CRM provider records | `list_provider_record_fields`, `list_provider_record_types`, `provider_record_detail` |
| Routines and workflows | `finish_routine_run`, `get_routine`, `get_routine_run`, `list_routines`, `record_routine_run_action`, `routine_config`, `routine_context_candidates`, `routine_context_item_add`, `routine_context_item_remove`, `routine_create`, `routine_delete`, `routine_outcome_definition_create`, `routine_outcome_definition_delete`, `routine_outcome_definition_update`, `routine_outcome_definitions_reorder`, `routine_run_delete`, `routine_run_file_upload_complete`, `routine_run_file_upload_prepare`, `routine_run_settings_update`, `routine_runs`, `routine_skill_link`, `routine_skill_unlink`, `routine_update`, `run_queue_create`, `run_queues`, `start_routine_run`, `workflow_completion_create`, `workflow_completion_update` |
| Skills | `get_skill`, `get_skill_file`, `list_skills`, `skill_create`, `skill_delete`, `skill_draft`, `skill_draft_file`, `skill_drafts`, `skill_file_create`, `skill_file_delete`, `skill_file_update`, `skill_file_upload_complete`, `skill_file_upload_prepare`, `skill_publish`, `skill_update`, `skill_version_restore` |
| Sync engine rules | `sync_engine_rule`, `sync_engine_rule_check`, `sync_engine_rule_create`, `sync_engine_rule_tags`, `sync_engine_rule_tags_update`, `sync_engine_rule_update`, `sync_engine_rules`, `sync_engine_ruleset`, `sync_engine_ruleset_add_rules`, `sync_engine_ruleset_create`, `sync_engine_ruleset_remove_rules`, `sync_engine_ruleset_tags_update`, `sync_engine_ruleset_update` |
| Account and team | `partner_managed_teams`, `team_members`, `whoami` |

## Docs

- Website: https://supered.io
- Server URL: https://app.supered.io/mcp

Logo is the Supered logo from the vendor's plugin submission.

## License

MIT
