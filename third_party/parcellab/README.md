# parcelLab

Cursor plugin that connects agents to [parcelLab](https://www.parcellab.com), the post-purchase experience platform for retailers and brands, through parcelLab's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Review and configure the signed-in account's customer journeys, messages, and layouts; Order Status Page and Returns Portal configuration, themes, and translations; campaigns and notifications; return registrations and approvals; and carrier and order integrations. Look up order status and tracking checkpoints, register returns, mark shipment claims, query analytics tables, and search parcelLab's public documentation. It is the same configuration surface the parcelLab App uses, exposed as tools.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **parcelLab**.
3. Click **Install**, then complete the parcelLab sign-in prompt and approve the access request.

Or run `/add-plugin parcellab` in chat.

## MCP

```json
{
  "mcpServers": {
    "parcellab": {
      "type": "http",
      "url": "https://agents.parcellab.com/admin/mcp/"
    }
  }
}
```

The trailing slash in the URL is required; `https://agents.parcellab.com/admin/mcp` redirects (307) to the slash form.

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against parcelLab's authorization server at `agents.parcellab.com`; sign-in is delegated to the parcelLab login, including customer SSO. Cursor registers itself and prompts for parcelLab sign-in when the plugin connects, so there is no API key or client ID to configure. parcelLab API tokens are not accepted on the MCP endpoint. The registered client is granted the server's default scopes (`openid`, `profile`, `email`, `accounts`, `groups`, `roles`, `offline_access`, `mcp`, `mcp:preview`, `mcp:full`, `returns:registration`, `track:orderinfo`, `reporting`); what each tool can actually do is then limited by the signed-in user's accounts and groups.

## Before you connect

You need a parcelLab App user; the agent acts as the user who signs in. parcelLab also requires the OpenAI opt-in to be enabled on the account. What the agent can do follows your parcelLab permissions:

- **Configuration Admin or Account Setup Admin:** the full tool set, including create, update, and publish tools.
- **Other users:** read tools plus draft edits for themes and translations.
- **Analytics** (`data_describe_tables`, `data_query_data`) needs the Reporting & Analytics role or one of the admin groups.

Every tool call is checked against the accounts your user belongs to; account IDs outside that set are rejected.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Accounts & users | `account_get_account`, `account_get_account_config_map`, `account_get_account_hierarchy`, `account_get_my_user`, `account_get_user`, `account_list_users`, `account_search_accounts` | `account_update_my_user_profile` |
| Configuration & services | `config_list_clients`, `config_get_client_config`, `config_list_couriers`, `config_get_courier`, `config_list_filter_fields`, `config_get_filter_field`, `config_list_integrations`, `config_get_integration`, `config_list_whitelabel_domains`, `config_get_whitelabel_domain`, `config_list_app_install_history`, `service_list_services`, `service_get_service` | — |
| Apps & manual actions | `apps_get_custom_app`, `apps_list_manual_actions`, `apps_preflight_manual_action` | `apps_invoke_manual_action` |
| Journeys, messages & layouts | `journey_list_journey_configurations`, `journey_get_journey_configuration`, `journey_get_journey_trigger_configuration`, `journey_list_journey_trigger_events`, `journey_get_journey_trigger_event`, `journey_list_message_types`, `journey_get_message_type`, `journey_get_message`, `journey_list_journey_layouts`, `journey_get_journey_layout` | `journey_create_message`, `journey_update_message`, `journey_test_message`, `journey_create_message_type`, `journey_update_message_type`, `journey_create_journey_layout`, `journey_update_journey_layout`, `journey_send_trace` |
| Campaigns & notifications | `campaign_list_campaigns`, `campaign_get_campaign`, `campaign_list_audiences`, `campaign_get_audience`, `campaign_get_content_type`, `notifications_list_notifications`, `notifications_get_notification` | — |
| Returns Portal | `returns_list_return_portals`, `returns_get_return_portal`, `returns_get_return_portal_clean_diff`, `returns_get_returns_portal_config_schema`, `returns_get_returns_portal_context_schema`, `returns_list_themes`, `returns_get_theme`, `returns_get_theme_guidance`, `returns_list_theme_assets`, `returns_get_theme_asset`, `returns_get_translation` | `returns_create_return_portal`, `returns_update_return_portal`, `returns_publish_return_portal`, `returns_create_theme`, `returns_update_theme`, `returns_edit_theme_asset`, `returns_delete_theme_asset`, `returns_publish_theme`, `returns_set_translation_strings` |
| Return registrations & integrations | `returns_list_return_registrations`, `returns_get_return_registration`, `returns_list_return_rejection_reasons`, `returns_list_courier_apis`, `returns_get_courier_api`, `returns_list_integrated_carriers`, `returns_list_order_apis`, `returns_get_order_api`, `returns_get_credentials_request_draft` | `returns_set_return_approval`, `returns_update_courier_api`, `returns_update_order_api` |
| Order Status Page | `track_list_order_status_pages`, `track_get_order_status_page`, `track_get_order_status_page_clean_diff`, `track_get_order_status_page_config_schema`, `track_get_order_status_page_context_schema`, `track_list_order_status_page_translations`, `track_get_order_status_page_translation`, `track_list_order_status_page_themes`, `track_get_order_status_page_theme`, `track_get_order_status_page_theme_guidance`, `track_list_order_status_page_theme_assets`, `track_get_order_status_page_theme_asset` | `track_create_order_status_page`, `track_patch_order_status_page`, `track_publish_order_status_page`, `track_create_order_status_page_translation`, `track_set_order_status_page_translation_strings`, `track_create_order_status_page_theme`, `track_update_order_status_page_theme`, `track_edit_order_status_page_theme_asset`, `track_delete_order_status_page_theme_asset`, `track_publish_order_status_page_theme` |
| Order status, returns & claims (shopper tools) | `public_order_info`, `portal_list_app_urls`, `public_registration_get_article_selection`, `public_registration_get_options`, `track_list_claim_reasons` | `public_start_return_process`, `public_registration_update_article_selection`, `public_registration_select_option`, `public_submit_registration`, `track_create_claim`, `track_reverse_claim` |
| Data protection | `portal_list_data_protection_requests`, `portal_get_data_protection_request` | `portal_create_data_protection_request` |
| Analytics | `data_describe_tables`, `data_query_data` | — |
| Documentation | `knowledge_search_public_document_set`, `knowledge_partner_document_search` | — |

parcelLab's tool reference lists about 120 tools on the admin endpoint at the time of writing. The hosted server is the source of truth for tool names and schemas, and the list your user sees depends on account permissions and scopes; see the [MCP tool reference](https://docs.parcellab.com/docs/developers/agents/mcp-server/tool-reference) for the current list. Call `account_get_my_user` as a read-only smoke test after connecting; it returns the parcelLab user for the connection.

## Notes

- Tools declare whether they read or write. Publishing tools (`returns_publish_return_portal`, `returns_publish_theme`, `track_publish_order_status_page`, `track_publish_order_status_page_theme`) are marked destructive; review the `*_clean_diff` output and confirm before publishing, because they change what shoppers see.
- Theme and translation edits are saved as drafts until published. Users outside the admin groups can draft these edits but not publish them.
- `journey_test_message` and `journey_send_trace` send test traffic through the account's journeys; `apps_invoke_manual_action` runs an installed action, so use `apps_preflight_manual_action` first.
- `returns_set_return_approval` decides a shopper's return; look up `returns_list_return_rejection_reasons` before rejecting.
- The shopper-facing tools (`public_*`, `track_*_claim`) are also served from parcelLab's customer endpoint `https://agents.parcellab.com/mcp/`; the admin endpoint used by this plugin includes them.
- Tool results are returned to the AI client and its model provider. parcelLab does not store conversation content, but logs which tools each user called and failed calls with redacted arguments.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- parcelLab MCP server: https://docs.parcellab.com/docs/developers/agents/mcp-server
- MCP tool reference: https://docs.parcellab.com/docs/developers/agents/mcp-server/tool-reference
- Bring your own AI (connecting MCP clients): https://parcellab.com/copilot/bring-your-own-ai/
- Server URL: https://agents.parcellab.com/admin/mcp/

Logo is parcelLab's official logo mark, published on parcelLab's product CDN.

## License

MIT
