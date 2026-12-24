# Sitework by Sourcy

Cursor plugin that connects agents to [Sitework by Sourcy](https://siteworkbysourcy.com) through Sitework by Sourcy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Sitework by Sourcy is construction management software for contractors. This connector works in your company's account with the access you already have. Read projects, schedules, tasks, daily logs, estimates, change orders, permits and invoices. Create and update tasks, notes, logs, meetings and estimates, and message clients. Ask "Which tasks are overdue on this job?" or "Which invoices are unpaid?" Payments are recorded, never sent: it doesn't move money. Sign-in is OAuth with a Sitework account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Sitework by Sourcy**.
3. Click **Install**, then complete the Sitework by Sourcy sign-in prompt.

Or run `/add-plugin sitework-by-sourcy` in chat.

## MCP

```json
{
  "mcpServers": {
    "sitework-by-sourcy": {
      "type": "http",
      "url": "https://mcp.siteworkbysourcy.com/mcp"
    }
  }
}
```

Sitework by Sourcy uses OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Sitework account.

## What agents can do

The server exposes 171 tools:

| Category | Tools |
| --- | --- |
| Daily overview and search | `get_my_day`, `get_today_brief`, `get_attention_items`, `list_staff_inbox`, `search`, `fetch`, `get_weather` |
| Actions and undo | `list_tool_areas`, `find_actions`, `get_action_status`, `get_sitework_action_status`, `confirm_change`, `run_tool`, `run_read_action`, `run_write_action`, `run_approved_sitework_action`, `undo_action` |
| Projects | `list_projects`, `get_project`, `get_project_status`, `get_project_pdf`, `create_project`, `update_project`, `update_project_address`, `archive_project`, `move_project_stage`, `list_project_staff`, `get_company_trade_workspace` |
| Schedule, stages and milestones | `list_schedule`, `get_project_schedule`, `get_schedule_lookahead`, `get_construction_project_plan`, `create_schedule_activity`, `update_schedule_activity`, `record_activity_progress`, `create_stage`, `update_stage`, `complete_stage`, `propose_create_construction_phase`, `create_milestone`, `update_milestone` |
| Tasks, follow-ups and reminders | `list_tasks`, `list_my_tasks`, `get_task`, `create_task`, `update_task`, `save_tasks`, `delete_task`, `list_my_follow_ups`, `complete_follow_up`, `list_reminders`, `list_my_reminders`, `create_reminder`, `update_reminder`, `complete_reminder` |
| Daily logs and notes | `list_daily_logs`, `list_construction_daily_logs`, `get_construction_daily_log`, `create_daily_log`, `update_daily_log`, `submit_daily_log`, `add_daily_log_crew`, `create_note`, `update_note`, `reply_to_note` |
| Time and team | `log_hours`, `save_time_entries`, `list_firm_employees` |
| Meetings | `list_meetings`, `get_meeting`, `schedule_meeting`, `update_meeting` |
| Clients and contacts | `list_clients`, `get_client`, `create_client`, `update_client`, `list_client_contacts`, `add_client_contact`, `update_client_contact_info`, `list_open_client_requests`, `log_client_interaction` |
| Messages and email | `list_messages`, `send_project_message`, `list_email_threads`, `get_email_thread`, `reply_to_email_thread`, `file_email_thread`, `send_client_email` |
| Estimates | `list_estimates`, `list_project_estimates`, `get_construction_estimate`, `add_estimate_lines`, `list_estimate_prices`, `list_construction_assemblies`, `list_construction_cost_codes`, `list_estimating_partners`, `propose_create_construction_estimate`, `propose_revise_construction_estimate`, `propose_add_construction_estimate_line`, `propose_remove_construction_estimate_line`, `propose_update_construction_estimate_markup`, `propose_apply_construction_assembly_takeoff`, `propose_add_estimating_partner` |
| Proposals and change orders | `list_proposals`, `get_proposal`, `create_proposal`, `update_proposal`, `send_proposal`, `propose_create_draft_proposal_from_reviewed_estimate`, `list_change_orders`, `get_change_order`, `create_change_order`, `update_change_order`, `submit_change_order` |
| Invoices and job costs | `list_invoices`, `get_invoice`, `create_invoice`, `update_invoice`, `send_invoice`, `get_job_cost_report`, `get_pay_applications` |
| Bids, subcontracts and purchasing | `list_bid_packages`, `get_subcontracts_workspace`, `get_project_subcontractor_insurance`, `propose_set_project_insurance_requirement`, `get_purchase_orders`, `get_selections_workspace` |
| Permits and inspections | `list_project_permits`, `get_permit_package_document`, `get_permit_submission_workspace`, `get_inspections`, `request_inspection`, `record_inspection_result` |
| RFIs and submittals | `get_rfi_log`, `create_rfi`, `respond_to_rfi`, `get_submittal_log`, `log_submittal`, `review_submittal` |
| Punch list, service and safety | `get_punch_list`, `open_punch_item`, `save_punch_items`, `close_punch_item`, `get_service_tickets`, `open_service_ticket`, `list_safety_incidents`, `report_incident` |
| Drawings and scan measurements | `get_drawing_register`, `get_drawing_markup_status`, `propose_save_private_drawing_markup`, `get_scan_measurement_history`, `preview_scan_measurement_transfer`, `propose_save_scan_measurement`, `propose_transfer_reviewed_scan_measurement` |
| Files and photos | `list_documents`, `list_project_folders`, `create_project_folder`, `start_file_upload`, `finish_file_upload`, `upload_file`, `move_file`, `share_file_with_client`, `get_project_photos`, `register_project_photo`, `get_trade_evidence_template` |
| Alerts and webhooks | `list_alerts`, `list_alert_webhooks`, `create_alert_webhook`, `update_alert_webhook`, `revoke_alert_webhook`, `test_alert_webhook` |

## Docs

- Website: https://siteworkbysourcy.com
- Server URL: https://mcp.siteworkbysourcy.com/mcp

Logo is the Sitework by Sourcy logo from the vendor's plugin submission.

## License

MIT
