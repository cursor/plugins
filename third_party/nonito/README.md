# Nonito

Cursor plugin that connects agents to [Nonito](https://nonito.io) through Nonito's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Nonito is a customer engagement platform for e-commerce brands (WhatsApp, SMS and email). The Nonito MCP server lets an agent work in a Nonito workspace: list, build, validate and enable automated marketing flows; look up contacts and customer profiles; build and preview segments; design, test and schedule email campaigns; and read flow performance and attributed revenue. Remote Streamable HTTP with OAuth 2.1 and granular scopes (flows, customers, email read/write/send).

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Nonito**.
3. Click **Install**, then complete the Nonito sign-in prompt.

Or run `/add-plugin nonito` in chat.

## MCP

```json
{
  "mcpServers": {
    "nonito": {
      "type": "http",
      "url": "https://mcp.nonito.io/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Nonito sign-in at `mcp.nonito.io`. Nonito supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Nonito account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `whoami`, `get_store_sync_status`, `get_brand_kit`, `list_flows`, `get_flow`, `validate_flow`, `create_flow`, `update_flow`, `enable_flow`, `disable_flow`, `list_segments`, `get_segment`, `list_segment_fields`, `preview_segment`, `suggest_segments`, `create_segment`, `update_segment`, `delete_segment`, `list_contacts`, `search_contacts`, `get_customer_profile`, `get_customer_segments`, `list_segment_customers`, `get_customer_changes`, `get_flow_performance`, `list_attributed_orders`, `get_store_sales`, `get_top_products`, `list_products`, `get_loyalty_overview`, `get_customer_loyalty`, `create_discount_code`, `validate_email_template`, `preview_email_template`, `save_email_template`, `list_email_templates`, `get_email_template`, `upload_email_asset`, `import_email_template`, `estimate_email_audience`, `schedule_email_campaign`, `list_email_campaigns`, `get_email_campaign`, `cancel_email_campaign`, `send_email_test`, `get_email_campaign_report`, `get_brand_profile`, `get_crm_stage`, `get_customer_journey`, `get_customer_signals`, `list_insights`, `get_insight`, `get_insight_history`, `skip_insight`, `decide_insight`, `create_insight`, `update_insight`, `update_brand_profile`, `get_customer_voice`, `list_feedback`, `list_alerts`, `resolve_alert`, `reply_to_customer`, `list_whatsapp_templates`, `get_whatsapp_template`, `validate_whatsapp_template`, `create_whatsapp_template`, `delete_whatsapp_template`, `send_whatsapp_test`, `preview_whatsapp_campaign`, `schedule_whatsapp_campaign`, `list_whatsapp_campaigns`, `cancel_whatsapp_campaign`, `list_whatsapp_flows`, `get_whatsapp_flow`, `validate_whatsapp_flow`, `create_whatsapp_flow`, `update_whatsapp_flow`, `publish_whatsapp_flow`, `list_enterprise_flows`, `get_enterprise_flow`, `validate_enterprise_flow`, `create_enterprise_flow`, `update_enterprise_flow`, `enable_enterprise_flow`, `disable_enterprise_flow`, `get_enterprise_catalogue`, `get_enterprise_flow_performance`, `list_engine_contacts`, `get_engine_contact`, `get_enterprise_email_template`, `validate_enterprise_email_template`, `preview_enterprise_email_template`, `send_enterprise_email_test`, `save_enterprise_email_template`, `estimate_enterprise_email_audience`, `schedule_enterprise_email_campaign`, `list_enterprise_email_campaigns`, `get_enterprise_email_campaign`, `cancel_enterprise_email_campaign`, `validate_enterprise_sms`, `estimate_enterprise_audience`, `send_enterprise_sms_test`, `send_enterprise_whatsapp_test`, `schedule_enterprise_whatsapp_campaign`, `schedule_enterprise_sms_campaign`, `list_enterprise_campaigns`, `get_enterprise_campaign`, `cancel_enterprise_campaign`, `list_enterprise_inapp_messages`, `get_enterprise_inapp_message`, `preview_enterprise_inapp_message`, `create_enterprise_inapp_message`, `update_enterprise_inapp_message`, `publish_enterprise_inapp_message`, `pause_enterprise_inapp_message`, `fetch_page`, `web_search` |

## Docs

- Website: https://nonito.io
- Server URL: https://mcp.nonito.io/mcp

Logo is the Nonito logo from the vendor's plugin submission.

## License

MIT
