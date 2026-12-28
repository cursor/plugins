# Zuvrel

Cursor plugin that connects agents to [Zuvrel](https://zuvrel.com) through Zuvrel's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Zuvrel is field-service software for trade businesses such as HVAC, plumbing and electrical shops. Connect Zuvrel to look up customers, service history, and equipment, manage schedules, jobs, technicians, estimates, invoices, memberships, pricebook items, and shop reports.

## Install

In Cursor, open **Settings -> Plugins**, search for **Zuvrel**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin zuvrel`.

## MCP

```json
{
  "mcpServers": {
    "zuvrel": {
      "type": "http",
      "url": "https://app.zuvrel.com/mcp"
    }
  }
}
```

Zuvrel supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `zuvrel_add_change_order_to_invoice` | zuvrel add change order to invoice |
| `zuvrel_add_estimate_to_job` | zuvrel add estimate to job |
| `zuvrel_add_job_note` | zuvrel add job note |
| `zuvrel_add_job_part` | zuvrel add job part |
| `zuvrel_add_job_task` | zuvrel add job task |
| `zuvrel_add_membership_site` | zuvrel add membership site |
| `zuvrel_add_office_note` | zuvrel add office note |
| `zuvrel_add_refrigerant_log` | zuvrel add refrigerant log |
| `zuvrel_add_time_entry` | zuvrel add time entry |
| `zuvrel_add_to_bring_list` | zuvrel add to bring list |
| `zuvrel_address_suggest` | zuvrel address suggest |
| `zuvrel_alerts` | zuvrel alerts |
| `zuvrel_apply_credit` | zuvrel apply credit |
| `zuvrel_approve_time` | zuvrel approve time |
| `zuvrel_assign_tech` | zuvrel assign tech |
| `zuvrel_balance_due` | zuvrel balance due |
| `zuvrel_calculate_pricing_form` | zuvrel calculate pricing form |
| `zuvrel_calls` | zuvrel calls |
| `zuvrel_campaigns` | zuvrel campaigns |
| `zuvrel_cancel_job` | zuvrel cancel job |
| `zuvrel_cancel_membership` | zuvrel cancel membership |
| `zuvrel_cash_and_checks` | zuvrel cash and checks |
| `zuvrel_collections_reminder` | zuvrel collections reminder |
| `zuvrel_company_info` | zuvrel company info |
| `zuvrel_construction_projects` | zuvrel construction projects |
| `zuvrel_convert_estimate_to_job` | zuvrel convert estimate to job |
| `zuvrel_copy_from_job` | zuvrel copy from job |
| `zuvrel_cost_review` | zuvrel cost review |
| `zuvrel_create_change_order` | zuvrel create change order |
| `zuvrel_create_customer` | zuvrel create customer |
| `zuvrel_create_draw` | zuvrel create draw |
| `zuvrel_create_equipment` | zuvrel create equipment |
| `zuvrel_create_estimate` | zuvrel create estimate |
| `zuvrel_create_followup` | zuvrel create followup |
| `zuvrel_create_invoice` | zuvrel create invoice |
| `zuvrel_create_invoice_from_job` | zuvrel create invoice from job |
| `zuvrel_create_job` | zuvrel create job |
| `zuvrel_create_membership` | zuvrel create membership |
| `zuvrel_create_permit` | zuvrel create permit |
| `zuvrel_create_recurring_invoice` | zuvrel create recurring invoice |
| `zuvrel_create_recurring_job` | zuvrel create recurring job |
| `zuvrel_create_service_location` | zuvrel create service location |
| `zuvrel_customer_credit` | zuvrel customer credit |
| `zuvrel_customer_moved` | zuvrel customer moved |
| `zuvrel_customer_tags` | zuvrel customer tags |
| `zuvrel_decide_time_off` | zuvrel decide time off |
| `zuvrel_delete_time_entry` | zuvrel delete time entry |
| `zuvrel_deleted_estimates` | zuvrel deleted estimates |
| `zuvrel_dispatch_map` | zuvrel dispatch map |
| `zuvrel_estimate_options` | zuvrel estimate options |
| `zuvrel_estimate_preview` | zuvrel estimate preview |
| `zuvrel_estimate_reminders` | zuvrel estimate reminders |
| `zuvrel_estimate_reword` | zuvrel estimate reword |
| `zuvrel_estimate_templates` | zuvrel estimate templates |
| `zuvrel_estimates_not_billed` | zuvrel estimates not billed |
| `zuvrel_fleet_vehicles` | zuvrel fleet vehicles |
| `zuvrel_followups` | zuvrel followups |
| `zuvrel_get_construction_project` | zuvrel get construction project |
| `zuvrel_get_customer` | zuvrel get customer |
| `zuvrel_get_equipment` | zuvrel get equipment |
| `zuvrel_get_estimate` | zuvrel get estimate |
| `zuvrel_get_invoice` | zuvrel get invoice |
| `zuvrel_get_job` | zuvrel get job |
| `zuvrel_get_membership` | zuvrel get membership |
| `zuvrel_get_pricebook_item` | zuvrel get pricebook item |
| `zuvrel_get_service_location` | zuvrel get service location |
| `zuvrel_gps_closest` | zuvrel gps closest |
| `zuvrel_gps_eta` | zuvrel gps eta |
| `zuvrel_gps_live` | zuvrel gps live |
| `zuvrel_health_scan` | zuvrel health scan |
| `zuvrel_inbound_leads` | zuvrel inbound leads |
| `zuvrel_inventory` | zuvrel inventory |
| `zuvrel_invoice_collect_job` | zuvrel invoice collect job |
| `zuvrel_job_reviews` | zuvrel job reviews |
| `zuvrel_job_templates` | zuvrel job templates |
| `zuvrel_job_texts` | zuvrel job texts |
| `zuvrel_labor_warranties` | zuvrel labor warranties |
| `zuvrel_list_change_orders` | zuvrel list change orders |
| `zuvrel_list_customers` | zuvrel list customers |
| `zuvrel_list_equipment` | zuvrel list equipment |
| `zuvrel_list_estimates` | zuvrel list estimates |
| `zuvrel_list_invoices` | zuvrel list invoices |
| `zuvrel_list_job_photos` | zuvrel list job photos |
| `zuvrel_list_jobs` | zuvrel list jobs |
| `zuvrel_list_memberships` | zuvrel list memberships |
| `zuvrel_list_office_notes` | zuvrel list office notes |
| `zuvrel_list_pricebook` | zuvrel list pricebook |
| `zuvrel_list_purchase_orders` | zuvrel list purchase orders |
| `zuvrel_list_recurring_invoices` | zuvrel list recurring invoices |
| `zuvrel_list_recurring_jobs` | zuvrel list recurring jobs |
| `zuvrel_list_service_locations` | zuvrel list service locations |
| `zuvrel_list_techs` | zuvrel list techs |
| `zuvrel_load_calcs` | zuvrel load calcs |
| `zuvrel_log_followup` | zuvrel log followup |
| `zuvrel_log_mileage` | zuvrel log mileage |
| `zuvrel_log_quote_call` | zuvrel log quote call |
| `zuvrel_log_vehicle_service` | zuvrel log vehicle service |
| `zuvrel_mark_no_show` | zuvrel mark no show |
| `zuvrel_material_lists` | zuvrel material lists |
| `zuvrel_membership_plans` | zuvrel membership plans |
| `zuvrel_membership_reminders` | zuvrel membership reminders |
| `zuvrel_metrics` | zuvrel metrics |
| `zuvrel_morning_summary` | zuvrel morning summary |
| `zuvrel_move_job_customer` | zuvrel move job customer |
| `zuvrel_no_shows` | zuvrel no shows |
| `zuvrel_offer_open_slot` | zuvrel offer open slot |
| `zuvrel_open_invoices` | zuvrel open invoices |
| `zuvrel_open_permits` | zuvrel open permits |
| `zuvrel_open_slot_candidates` | zuvrel open slot candidates |
| `zuvrel_open_slots` | zuvrel open slots |
| `zuvrel_owner_dashboard` | zuvrel owner dashboard |
| `zuvrel_past_due_text` | zuvrel past due text |
| `zuvrel_permits` | zuvrel permits |
| `zuvrel_pin_job_note` | zuvrel pin job note |
| `zuvrel_post_team_chat` | zuvrel post team chat |
| `zuvrel_price_changes` | zuvrel price changes |
| `zuvrel_pricing_forms` | zuvrel pricing forms |
| `zuvrel_pto_balances` | zuvrel pto balances |
| `zuvrel_quotes_to_call` | zuvrel quotes to call |
| `zuvrel_record_cash_received` | zuvrel record cash received |
| `zuvrel_record_estimate_decision` | zuvrel record estimate decision |
| `zuvrel_record_membership_visit` | zuvrel record membership visit |
| `zuvrel_record_payment` | zuvrel record payment |
| `zuvrel_referrals` | zuvrel referrals |
| `zuvrel_refrigerant_logs` | zuvrel refrigerant logs |
| `zuvrel_renew_membership` | zuvrel renew membership |
| `zuvrel_report` | zuvrel report |
| `zuvrel_report_builder` | zuvrel report builder |
| `zuvrel_request_time_off` | zuvrel request time off |
| `zuvrel_restore_estimate` | zuvrel restore estimate |
| `zuvrel_route_plan` | zuvrel route plan |
| `zuvrel_schedule_board` | zuvrel schedule board |
| `zuvrel_schedule_job` | zuvrel schedule job |
| `zuvrel_search` | zuvrel search |
| `zuvrel_send_estimate` | zuvrel send estimate |
| `zuvrel_send_invoice` | zuvrel send invoice |
| `zuvrel_send_job_text` | zuvrel send job text |
| `zuvrel_send_text` | zuvrel send text |
| `zuvrel_set_estimate_number` | zuvrel set estimate number |
| `zuvrel_set_job_phases` | zuvrel set job phases |
| `zuvrel_set_job_status` | zuvrel set job status |
| `zuvrel_set_job_visits` | zuvrel set job visits |
| `zuvrel_set_membership_visits` | zuvrel set membership visits |
| `zuvrel_team_chat` | zuvrel team chat |
| `zuvrel_text_thread` | zuvrel text thread |
| `zuvrel_text_threads` | zuvrel text threads |
| `zuvrel_time_approvals` | zuvrel time approvals |
| `zuvrel_time_entries` | zuvrel time entries |
| `zuvrel_time_off` | zuvrel time off |
| `zuvrel_tools` | zuvrel tools |
| `zuvrel_unconfirmed_visits` | zuvrel unconfirmed visits |
| `zuvrel_undated_membership_visits` | zuvrel undated membership visits |
| `zuvrel_unschedule_job` | zuvrel unschedule job |
| `zuvrel_update_change_order` | zuvrel update change order |
| `zuvrel_update_customer` | zuvrel update customer |
| `zuvrel_update_equipment` | zuvrel update equipment |
| `zuvrel_update_estimate` | zuvrel update estimate |
| `zuvrel_update_invoice` | zuvrel update invoice |
| `zuvrel_update_job` | zuvrel update job |
| `zuvrel_update_job_task` | zuvrel update job task |
| `zuvrel_update_lead` | zuvrel update lead |
| `zuvrel_update_membership` | zuvrel update membership |
| `zuvrel_update_membership_site` | zuvrel update membership site |
| `zuvrel_update_office_note` | zuvrel update office note |
| `zuvrel_update_payment_date` | zuvrel update payment date |
| `zuvrel_update_payment_tip` | zuvrel update payment tip |
| `zuvrel_update_permit` | zuvrel update permit |
| `zuvrel_update_recurring_job` | zuvrel update recurring job |
| `zuvrel_update_service_location` | zuvrel update service location |
| `zuvrel_update_time_entry` | zuvrel update time entry |
| `zuvrel_waive_late_fee` | zuvrel waive late fee |
| `zuvrel_whoami` | zuvrel whoami |
| `zuvrel_zip_lookup` | zuvrel zip lookup |

## Docs

- Website: https://zuvrel.com
- MCP Server: https://app.zuvrel.com/mcp

Logo is the Zuvrel logo from the vendor's plugin submission.

## License

MIT
