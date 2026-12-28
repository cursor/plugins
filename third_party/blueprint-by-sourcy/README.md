# Blueprint by Sourcy

Cursor plugin that connects agents to [Blueprint by Sourcy](https://blueprintbysourcy.com) through Blueprint by Sourcy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Blueprint by Sourcy is project management, CRM and billing software for architecture and engineering firms. This connector works in your firm's account with the access you already have. Read projects, schedules, clients, leads, proposals, invoices, tasks, hours and client email. Create and update tasks, meetings, notes, leads and projects; draft and send proposals, invoices and emails. Ask "What's on my plate today?" or "Summarize this project before my client call". It never charges a card, refunds or moves money. Sign-in is OAuth with a Blueprint account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Blueprint by Sourcy**.
3. Click **Install**, then complete the Blueprint by Sourcy sign-in prompt.

Or run `/add-plugin blueprint-by-sourcy` in chat.

## MCP

```json
{
  "mcpServers": {
    "blueprint-by-sourcy": {
      "type": "http",
      "url": "https://mcp.blueprintbysourcy.com/mcp"
    }
  }
}
```

Blueprint by Sourcy uses OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Blueprint account.

## What agents can do

The server exposes 168 tools:

| Category | Tools |
| --- | --- |
| Daily overview and search | `get_my_day`, `get_my_access`, `get_dashboard`, `get_inbox`, `search`, `fetch` |
| Actions and undo | `find_actions`, `get_action_status`, `run_read_action`, `run_write_action`, `undo_action`, `resolve_request`, `delete_item` |
| Projects | `list_projects`, `get_project`, `get_project_board`, `create_project`, `update_project`, `update_project_address`, `update_project_fees`, `archive_project`, `unarchive_project`, `delete_project`, `move_project_to_client`, `list_project_activity`, `dismiss_risk_alert` |
| Phases, stages and milestones | `list_project_phases`, `create_project_phase`, `update_project_phase`, `setup_project_phases`, `import_phases_from_proposal`, `list_project_stages`, `create_project_stage`, `set_project_stage`, `move_project_stage`, `complete_project_stage`, `list_milestones`, `create_milestone`, `update_milestone` |
| Project notes and messages | `list_project_notes`, `add_project_note`, `update_project_note`, `pin_project_note`, `reply_to_project_note`, `list_project_messages`, `send_project_message` |
| Files and documents | `list_documents`, `list_project_files`, `get_project_file`, `get_file_history`, `upload_file`, `create_project_folder`, `rename_project_folder`, `move_project_files`, `restore_project_files`, `set_file_shared_with_client` |
| Permits | `list_permits`, `create_permit`, `update_permit` |
| Tasks and reminders | `list_tasks`, `create_task`, `create_tasks`, `update_task`, `update_tasks`, `list_reminders`, `create_reminder`, `update_reminder`, `complete_reminder`, `complete_followup` |
| Meetings | `list_meetings`, `get_meeting`, `create_meeting`, `update_meeting`, `cancel_meeting`, `rsvp_meeting`, `get_availability` |
| Clients and contacts | `list_clients`, `get_client`, `create_client`, `update_client`, `list_client_contacts`, `add_client_contact`, `update_client_contact`, `invite_client_to_portal`, `list_interactions`, `log_interaction`, `get_client_automation_settings`, `update_client_automation_settings`, `get_client_survey_settings`, `update_client_survey_settings` |
| Leads and pipeline | `list_leads`, `create_lead`, `set_lead_outcome`, `get_pipeline`, `move_deal_stage`, `create_pipeline_stage`, `update_pipeline_stage`, `reorder_pipeline_stages` |
| Proposals and change orders | `list_proposals`, `get_proposal`, `create_proposal`, `update_proposal`, `set_proposal_lines`, `send_proposal`, `request_proposal_approval`, `approve_proposal`, `accept_proposal_on_behalf`, `list_pending_approvals`, `request_signature`, `mark_proposal_paid`, `create_change_order` |
| Proposal library and pricing | `list_proposal_library`, `save_proposal_as_template`, `update_proposal_template`, `create_scope_clause`, `create_contract_clause`, `update_contract_clause`, `create_service_catalog_item`, `update_service_catalog_item`, `list_price_suggestions`, `submit_price_suggestion`, `get_price_suggestion_status` |
| Invoices and financials | `list_invoices`, `create_invoice`, `update_invoice`, `send_invoice`, `mark_invoice_paid`, `list_payments`, `record_payment`, `record_deposit`, `record_revenue_entry`, `get_financials` |
| Email, SMS and calls | `list_emails`, `get_email_thread`, `get_email_attachment`, `send_email`, `reply_email`, `file_email_thread`, `send_sms`, `list_voice_calls` |
| Time tracking | `list_time_entries`, `log_time_entries`, `get_timesheets`, `submit_timesheet`, `review_timesheet` |
| Team, disciplines and workload | `list_people`, `assign_project_staff`, `unassign_project_staff`, `assign_team_discipline`, `create_project_discipline`, `update_project_discipline`, `create_discipline_booking`, `update_discipline_booking`, `get_workload_plan`, `get_workload_summary`, `log_workload`, `set_workload_allocation`, `update_workload_entry` |
| Firm settings and notifications | `get_firm_settings`, `list_admin_events`, `mark_admin_events_read`, `mark_notification_read`, `set_notification_preferences`, `list_notification_webhooks`, `create_notification_webhook`, `update_notification_webhook`, `revoke_notification_webhook`, `test_notification_webhook` |

## Docs

- Website: https://blueprintbysourcy.com
- Server URL: https://mcp.blueprintbysourcy.com/mcp

Logo is the Blueprint by Sourcy logo from the vendor's plugin submission.

## License

MIT
