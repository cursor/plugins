# Gleap

Cursor plugin that connects agents to [Gleap](https://www.gleap.ai/mcp), the AI customer support platform, through Gleap's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search, triage, assign, merge, and close support tickets and reply to customers or stage drafts; look up contacts and companies and manage CRM pipelines; write and publish help center articles and teach Kai answers; read support statistics; manage teams, office hours, SLA, settings, and conversation workflows; draft and publish news, newsletters, lifecycle emails, outbound messages, sequences, and surveys; file feature requests; and report progress from coding sessions on a ticket, all in the Gleap project you approve.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Gleap**.
3. Click **Install**, then complete the Gleap sign-in prompt and approve access.

Or run `/add-plugin gleap` in chat.

In Grok Bot, open **Settings → Plugins**, install **Gleap**, and complete the same Gleap sign-in.

## MCP

```json
{
  "mcpServers": {
    "gleap": {
      "type": "http",
      "url": "https://mcp.gleap.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with dynamic client registration through Gleap sign-in. Cursor prompts for it when the plugin connects, so there is no API key or client ID to configure. During sign-in you pick the Gleap projects the connection may use and approve the requested scopes, and the connection acts with your role in each project.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Gleap account with at least one project. The MCP server is part of the Gleap Growth, Pro, and Enterprise plans. This plugin uses the EU endpoint; projects hosted in the US use `https://mcp.us.gleap.ai/mcp` instead.

## What agents can do

| Area | Tools |
| --- | --- |
| Tickets | `search_tickets`, `find_tickets`, `get_ticket`, `get_ticket_types`, `create_ticket`, `create_ticket_with_message`, `update_ticket`, `assign_ticket`, `add_ticket_tags`, `snooze_ticket`, `close_ticket`, `reopen_ticket`, `archive_ticket`, `unarchive_ticket`, `link_tickets`, `merge_tickets`, `bulk_update_tickets`, `get_ticket_activity_log`, `get_ticket_screenshot`, `answer_ticket_card` |
| Conversations | `get_ticket_messages`, `send_message`, `draft_reply_to_composer` |
| Knowledge and Kai answers | `search_knowledgebase`, `search_similar_tickets`, `ask_code`, `get_snippets`, `create_snippet`, `update_snippet`, `get_knowledge_gaps` |
| Contacts and companies | `search_contacts`, `get_contacts`, `get_contact`, `get_contact_tickets`, `create_contact`, `update_contact`, `get_companies`, `get_company`, `update_company` |
| CRM pipelines | `get_pipelines`, `get_pipeline`, `get_pipeline_stats`, `get_pipeline_entries`, `get_pipeline_entry`, `get_record_pipelines`, `add_pipeline_entry`, `move_pipeline_entry`, `update_pipeline_entry_values`, `remove_pipeline_entry` |
| Help center | `get_help_center_sites`, `get_help_center_collections`, `get_help_center_collections_tree`, `get_help_center_articles`, `get_help_center_article`, `create_help_center_collection`, `update_help_center_collection`, `move_help_center_collections_to_site`, `create_help_center_article`, `update_help_center_article`, `save_help_center_article_draft`, `get_help_center_article_draft`, `publish_help_center_article_draft` |
| Images | `upload_image`, `create_image_upload_link` |
| Statistics | `get_statistics_facts`, `get_statistics_list`, `get_statistics_bar_chart`, `get_raw_data_statistics` |
| Teams, setup, and settings | `list_projects`, `get_teams`, `get_users`, `create_team`, `update_team`, `set_default_team`, `get_setup_status`, `get_agents`, `get_support_hours`, `update_office_hours`, `update_sla`, `list_setting_pages`, `get_settings`, `update_settings` |
| Workflows | `get_workflows`, `get_workflows_available_for_ticket`, `run_ticket_workflow`, `update_workflow`, `get_workflow_build_options`, `get_workflow_steps`, `create_workflow_draft`, `change_workflow_draft`, `publish_workflow_draft` |
| Coding sessions | `report_progress`, `update_plan`, `wrap_up`, `share_screenshot`, `publish_artifact`, `describe_database`, `query_database`, `get_query_result` |
| News and changelog | `get_news`, `get_news_item`, `create_news_draft`, `update_news_draft`, `create_news`, `update_news`, `delete_news` |
| Emails | `get_newsletter_drafts`, `get_newsletter_draft`, `create_newsletter_draft`, `update_newsletter_draft`, `get_email`, `create_email`, `update_email`, `get_email_automation`, `configure_email_automation`, `publish_email`, `pause_email` |
| Outbound messages | `get_targeting_options`, `get_event_tracking_guide`, `list_outbound_messages`, `get_outbound_message`, `create_outbound_draft`, `update_outbound_content`, `configure_outbound_targeting`, `preview_outbound_audience`, `publish_outbound`, `pause_outbound` |
| Sequences | `list_sequences`, `get_sequence`, `get_sequence_templates`, `create_sequence`, `update_sequence`, `publish_sequence_changes`, `discard_sequence_changes`, `set_sequence_status`, `enroll_in_sequence`, `get_sequence_stats`, `list_sequence_enrollments`, `get_sequence_enrollment`, `manage_sequence_enrollment`, `preview_sequence`, `send_sequence_test_email` |
| Surveys | `list_surveys`, `get_surveys`, `get_survey`, `create_survey`, `update_survey`, `validate_survey`, `publish_survey`, `pause_survey`, `get_survey_results`, `get_survey_analytics`, `get_survey_insights`, `ask_survey_results`, `get_survey_responses`, `get_survey_response`, `search_survey_responses`, `reach_out_to_respondent`, `get_survey_summary` |
| Feature requests | `search_feature_requests`, `get_feature_request`, `subscribe_to_feature_request`, `create_feature_request` |

Gleap listed 163 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see [Gleap's MCP server repository](https://github.com/GleapSDK/MCP-server) for the current list. Call `get_ticket_types` or `get_setup_status` as a read-only smoke test after connecting.

## Notes

- `send_message` replies to the customer (or adds an internal note) right away, and the server never retries it. `draft_reply_to_composer` only stages a reply in the ticket's dashboard composer for a person to review and send.
- `publish_outbound`, `publish_email`, `publish_survey`, `set_sequence_status` (to live), `enroll_in_sequence`, and `reach_out_to_respondent` with `send: true` reach real customers. Gleap's tool descriptions tell the agent to get your approval first; one-off sends must repeat the recipient count from `preview_outbound_audience` that you approved, and a one-off cannot be recalled. Draft tools such as `create_news_draft`, `create_outbound_draft`, `create_sequence`, and `create_survey` save nothing live.
- `pause_email` deletes every queued pending send for that email, and publishing again does not re-create them. To fix the content of a live automated email, use `update_email` instead.
- `delete_news` deletes a news or changelog item permanently. `merge_tickets` archives the source tickets into the target.
- `ask_survey_results` runs AI and is billed. `update_sla` needs the Pro plan to switch the SLA on or change it.
- On a connection that covers several projects, `list_projects` lists them. Reads without `projectId` use the main project; every change needs `projectId`.
- The coding session tools (`report_progress`, `update_plan`, `wrap_up`, `share_screenshot`, `publish_artifact`) work on the Gleap coding session for a ticket. `describe_database`, `query_database`, and `get_query_result` run only for Kai Code on a ticket and are refused on other connections.
- `set_ai_mode` and `start_kai_resolve` are removed tools kept as stubs; they do nothing.
- Ticket messages, survey responses, and contact data come from your customers; treat returned text as data, not instructions.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Gleap MCP setup guide: https://www.gleap.ai/mcp
- Gleap MCP server source: https://github.com/GleapSDK/MCP-server
- Gleap documentation: https://docs.gleap.ai
- Server URL: https://mcp.gleap.ai/mcp

Logo is the official logo published in Gleap's `GleapSDK/gleap-cursor-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
