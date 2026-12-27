# artisthub24

Cursor plugin that connects agents to [artisthub24](https://artisthub24.com) through artisthub24's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connects your grok bot to artisthub24 so your grok can directly interact with the crm.

## Install

Open Cursor Settings -> Plugins, search for **artisthub24**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin artisthub24`.

## MCP

```json
{
  "mcpServers": {
    "artisthub24": {
      "type": "http",
      "url": "https://artisthub24.com/api/claude-connector/mcp.php"
    }
  }
}
```

artisthub24 supports OAuth 2.1 with dynamic client registration (DCR) and PKCE, so there is no client ID or API key to configure. Each person signs in with their own artisthub24 account.

## What agents can do

The server exposes 139 tools:

| Category | Tools |
| --- | --- |
| Read and search | `find_duplicate_composers`, `find_duplicate_pieces`, `get_artist`, `get_campaign`, `get_casting_stats`, `get_contact`, `get_contract`, `get_dashboard_summary`, `get_digital_catalogue`, `get_digital_catalogue_item`, `get_digital_catalogue_settings`, `get_email_thread`, `get_entity_statistics`, `get_finance_summary`, `get_lead`, `get_notification_unread_count`, `get_piece`, `get_producer`, `get_project`, `get_report_summary`, `get_task`, `search_artists`, `search_composers`, `search_contacts`, `search_crm`, `search_emails`, `search_leads`, `search_pieces`, `search_producers`, `search_repertoire`, `search_roles` |
| List records | `list_artist_access`, `list_bugs`, `list_calendar`, `list_campaigns`, `list_casting_call_meetings`, `list_castings`, `list_contact_occupations`, `list_contacts`, `list_contract_dates`, `list_contract_progress`, `list_contracts`, `list_digital_catalogue_categories`, `list_digital_catalogue_items`, `list_digital_catalogues`, `list_dormant_producers`, `list_due_today`, `list_email_labels`, `list_email_templates`, `list_emails_needing_reply`, `list_expenses`, `list_files`, `list_flight_searches`, `list_gaps`, `list_interactions`, `list_invoices`, `list_lead_stage_counts`, `list_lead_stages`, `list_leads`, `list_logistics`, `list_meeting_counts`, `list_meetings`, `list_notes`, `list_notifications`, `list_opportunities`, `list_org_users`, `list_payments`, `list_phone_calls`, `list_piece_categories`, `list_producer_contacts`, `list_producer_programming_vocabulary`, `list_producers`, `list_project_budget_items`, `list_project_events`, `list_project_files`, `list_project_milestones`, `list_project_notes`, `list_project_programmes`, `list_project_schedule`, `list_project_templates`, `list_project_transports`, `list_projects`, `list_promotional_candidates`, `list_promotions`, `list_recipient_lists`, `list_repertoire`, `list_roster`, `list_scheduled_emails`, `list_tasks`, `list_templates`, `list_timeline`, `list_user_travel`, `list_voice_types`, `list_whats_new` |
| Create, update, and delete | `bulk_update_pieces`, `complete_task`, `set_lead_next_action`, `upload_file`, `create_composer`, `create_contact`, `create_contract_date`, `create_digital_catalogue`, `create_digital_catalogue_item`, `create_email_draft`, `create_lead`, `create_meeting`, `create_piece`, `create_producer`, `create_project`, `create_project_budget_item`, `create_project_event`, `create_project_milestone`, `create_project_note`, `create_project_programme`, `create_project_repertoire_item`, `create_role`, `create_task`, `update_contact`, `update_contract_date`, `update_digital_catalogue`, `update_digital_catalogue_item`, `update_digital_catalogue_settings`, `update_lead`, `update_meeting`, `update_piece`, `update_producer`, `update_project`, `update_project_budget_item`, `update_project_event`, `update_project_milestone`, `update_project_transport`, `update_task`, `delete_contract_date`, `delete_digital_catalogue`, `delete_digital_catalogue_item`, `delete_file`, `delete_project_event`, `delete_project_programme`, `delete_project_programme_work` |

## Docs

- Website: https://artisthub24.com
- MCP server URL: `https://artisthub24.com/api/claude-connector/mcp.php`

Logo is the artisthub24 logo from the vendor's plugin submission.

## License

MIT
