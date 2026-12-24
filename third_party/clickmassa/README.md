# ClickMassa

Cursor plugin that connects agents to [ClickMassa](https://clickmassa.com.br) through ClickMassa's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

ClickMassa is a customer service and sales platform for WhatsApp, Instagram, Messenger and Telegram. Connect your account and ask how many conversations are waiting for a reply, what open deals are worth in each pipeline stage, how much the team sold this month, or which.

## Install

In Cursor, open **Settings -> Plugins**, search for **ClickMassa**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin clickmassa
```

## MCP

```json
{
  "mcpServers": {
    "clickmassa": {
      "type": "http",
      "url": "https://mcp.mensagem.dev/mcp"
    }
  }
}
```

ClickMassa supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own ClickMassa account.

## What agents can do

| Tool |
| --- |
| `account_profile_get` |
| `account_site_read` |
| `agenda_settings_update` |
| `agents_online` |
| `ai_agents_activation_preview` |
| `ai_agents_create` |
| `ai_agents_get` |
| `ai_agents_list` |
| `ai_agents_set_actions` |
| `ai_agents_set_status` |
| `ai_agents_test` |
| `ai_agents_update` |
| `ai_assistant_settings_get` |
| `ai_assistant_settings_update` |
| `ai_conversation_handoff` |
| `ai_goals_get` |
| `ai_goals_update` |
| `ai_knowledge_add` |
| `ai_knowledge_list` |
| `ai_knowledge_remove` |
| `ai_knowledge_update` |
| `ai_permissions_get` |
| `ai_permissions_update` |
| `ai_unanswered_answer` |
| `automations_audience_size` |
| `automations_create` |
| `automations_forecast` |
| `automations_get` |
| `automations_list` |
| `automations_pause` |
| `automations_runs` |
| `billing_ai_credits_balance` |
| `billing_plan_usage` |
| `billing_send_balance` |
| `business_hours_create` |
| `business_hours_get` |
| `business_hours_update` |
| `calendar_appointments_cancel` |
| `calendar_appointments_create` |
| `calendar_appointments_list` |
| `calendar_appointments_reschedule` |
| `calendar_messages_update` |
| `calendar_professional_hours_set` |
| `calendar_professional_services_set` |
| `calendar_professionals_list` |
| `calendar_services_create` |
| `calendar_services_list` |
| `calendar_services_update` |
| `calendar_slots_list` |
| `campaigns_audience_size` |
| `campaigns_cost_estimate` |
| `campaigns_create` |
| `campaigns_failures` |
| `campaigns_get` |
| `campaigns_list` |
| `campaigns_pause` |
| `campaigns_recipients` |
| `campaigns_send_test` |
| `campaigns_summary` |
| `campaigns_update` |
| `catalog_product_variants` |
| `catalog_products_list` |
| `catalog_stock_adjust` |
| `catalog_variants_set` |
| `channels_get` |
| `channels_list` |
| `channels_settings_update` |
| `channels_status` |
| `closing_reasons_create` |
| `closing_reasons_list` |
| `closing_reasons_update` |
| `closing_settings_get` |
| `closing_settings_update` |
| `companies_add_note` |
| `companies_conversations` |
| `companies_create` |
| `companies_deals` |
| `companies_get` |
| `companies_list_notes` |
| `companies_search` |
| `companies_set_tags` |
| `companies_update` |
| `contact_origins_create` |
| `contact_origins_list` |
| `contacts_add_ad_referral` |
| `contacts_add_note` |
| `contacts_add_tag` |
| `contacts_block` |
| `contacts_count` |
| `contacts_create` |
| `contacts_delete` |
| `contacts_filled_fields` |
| `contacts_get` |
| `contacts_history` |
| `contacts_import` |
| `contacts_merge` |
| `contacts_merge_preview` |
| `contacts_opt_out` |
| `contacts_remove_tag` |
| `contacts_search` |
| `contacts_segments_list` |
| `contacts_set_origin` |
| `contacts_update` |
| `conversations_add_note` |
| `conversations_assign` |
| `conversations_by_contact` |
| `conversations_get` |
| `conversations_list` |
| `conversations_list_groups` |
| `conversations_list_messages` |
| `conversations_reopen` |
| `conversations_resolve` |
| `conversations_search_messages` |
| `conversations_send_media` |
| `conversations_send_message` |
| `conversations_send_template` |
| `conversations_send_utility` |
| `conversations_set_tags` |
| `conversations_start` |
| `conversations_start_template_cost` |
| `conversations_template_cost` |
| `conversations_transfer` |
| `conversations_waiting` |
| `copilot_settings_get` |
| `copilot_settings_update` |
| `csat_settings_get` |
| `csat_settings_update` |
| `custom_fields_create` |
| `custom_fields_list` |
| `custom_fields_update` |
| `deals_by_contact` |
| `deals_create` |
| `deals_delete` |
| `deals_get` |
| `deals_list` |
| `deals_lose` |
| `deals_move_stage` |
| `deals_search` |
| `deals_update` |
| `deals_win` |
| `departments_create` |
| `departments_list` |
| `departments_update` |
| `distribution_rules_get` |
| `distribution_rules_update` |
| `flow_folders_list` |
| `flows_create` |
| `flows_duplicate` |
| `flows_export` |
| `flows_get` |
| `flows_import` |
| `flows_list` |
| `flows_pause` |
| `flows_save_graph` |
| `flows_start_for_contact` |
| `flows_update` |
| `goals_create` |
| `goals_list` |
| `goals_update` |
| `integrations_log` |
| `loss_reasons_create` |
| `loss_reasons_update` |
| `orders_create` |
| `orders_get` |
| `orders_list` |
| `orders_set_status` |
| `orders_summary` |
| `pipelines_create` |
| `pipelines_update` |
| `quick_replies_create` |
| `quick_replies_delete` |
| `quick_replies_list` |
| `quick_replies_list_variables` |
| `quick_replies_update` |
| `reference_list_agents` |
| `reference_list_loss_reasons` |
| `reference_list_pipelines` |
| `reference_list_tags` |
| `reports_ai_attendants` |
| `reports_campaigns` |
| `reports_csat` |
| `reports_csat_analysis` |
| `reports_csat_questions` |
| `reports_goals` |
| `reports_management` |
| `reports_marketing_ads` |
| `reports_new_contacts` |
| `reports_overview` |
| `reports_pipeline` |
| `reports_productivity` |
| `reports_sales` |
| `reports_sales_month` |
| `reports_service` |
| `reports_sla` |
| `reports_unanswered_questions` |
| `reports_whatsapp_costs` |
| `reports_whatsapp_spend` |
| `roles_list` |
| `scheduled_messages_cancel` |
| `scheduled_messages_create` |
| `scheduled_messages_list` |
| `sequences_create` |
| `sequences_enroll` |
| `sequences_enroll_preview` |
| `sequences_enrollments` |
| `sequences_get` |
| `sequences_list` |
| `sequences_pause` |
| `sequences_unenroll` |
| `sequences_update` |
| `service_rules_get` |
| `service_rules_update` |
| `short_links_create` |
| `short_links_list` |
| `short_links_stats` |
| `sla_get` |
| `sla_settings_get` |
| `sla_settings_update` |
| `sla_update` |
| `stages_create` |
| `stages_update` |
| `store_get` |
| `tags_create` |
| `tags_update` |
| `tasks_comment_create` |
| `tasks_complete` |
| `tasks_create` |
| `tasks_delete` |
| `tasks_get` |
| `tasks_list` |
| `tasks_summary` |
| `tasks_timeline` |
| `tasks_update` |
| `templates_create` |
| `templates_delete` |
| `templates_get` |
| `templates_list` |
| `templates_update` |
| `users_add_department` |
| `users_deactivate` |
| `users_invite` |
| `users_list` |
| `users_remove_department` |
| `users_set_role` |
| `users_update` |
| `webhooks_create` |
| `webhooks_delete` |
| `webhooks_deliveries` |
| `webhooks_events_list` |
| `webhooks_list` |
| `webhooks_update` |
| `win_reasons_create` |
| `win_reasons_update` |

## Docs

- Website: https://clickmassa.com.br
- MCP Server: https://mcp.mensagem.dev/mcp

Logo is the ClickMassa logo from the vendor's plugin submission.

## License

MIT
