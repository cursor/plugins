# Dashlink

Cursor plugin that connects agents to [Dashlink](https://dashlink.ai) through Dashlink's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Dashlink is a link management platform for branded short links, deep links, QR codes and UTM tracking, with real-time analytics and AI insights. Official MCP: create and manage links, QR codes, campaigns, and reports from Grok Bot and Cursor. OAuth recommended, or REST API key. Docs: https://dashlink.ai/docs/dashlink-mcp

## Install

In Cursor, open **Settings -> Plugins**, search for **Dashlink**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin dashlink`.

## MCP

```json
{
  "mcpServers": {
    "dashlink": {
      "type": "http",
      "url": "https://mcp.dashlink.ai/mcp"
    }
  }
}
```

Dashlink supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `app_association_get_app_association` | app association get app association |
| `app_association_update_app_association` | app association update app association |
| `campaigns_add_shortlinks_to_channel` | campaigns add shortlinks to channel |
| `campaigns_create_campaign` | campaigns create campaign |
| `campaigns_create_channel` | campaigns create channel |
| `campaigns_delete_campaign` | campaigns delete campaign |
| `campaigns_delete_channel` | campaigns delete channel |
| `campaigns_fetch_channels` | campaigns fetch channels |
| `campaigns_get_campaign_details` | campaigns get campaign details |
| `campaigns_get_campaign_kpis` | campaigns get campaign kpis |
| `campaigns_get_campaigns` | campaigns get campaigns |
| `campaigns_remove_shortlinks_from_channel` | campaigns remove shortlinks from channel |
| `campaigns_update_campaign` | campaigns update campaign |
| `campaigns_update_channel` | campaigns update channel |
| `dashlink_analytics_download` | dashlink analytics download |
| `dashlink_analytics_query` | dashlink analytics query |
| `domains_check_platform_subdomain_availability` | domains check platform subdomain availability |
| `domains_create_domain` | domains create domain |
| `domains_create_platform_subdomain` | domains create platform subdomain |
| `domains_delete_domain` | domains delete domain |
| `domains_get_domain_ssl_status` | domains get domain ssl status |
| `domains_get_domain_usage` | domains get domain usage |
| `domains_get_domain_verification_info` | domains get domain verification info |
| `domains_get_platform_domain_parents` | domains get platform domain parents |
| `domains_get_user_domains` | domains get user domains |
| `domains_mark_default` | domains mark default |
| `domains_verify_domain` | domains verify domain |
| `dynamic_link_templates_bulk_delete_dynamic_link_templates` | dynamic link templates bulk delete dynamic link templates |
| `dynamic_link_templates_create_dynamic_link_template` | dynamic link templates create dynamic link template |
| `dynamic_link_templates_get_dynamic_link_templates` | dynamic link templates get dynamic link templates |
| `dynamic_link_templates_update_dynamic_link_template` | dynamic link templates update dynamic link template |
| `organization_get_organization_info` | organization get organization info |
| `organization_get_users` | organization get users |
| `plans_get_feature_limits` | plans get feature limits |
| `qrcode_bulk_edit` | qrcode bulk edit |
| `qrcode_create_qr_code` | qrcode create qr code |
| `qrcode_download_qr_code_image` | qrcode download qr code image |
| `qrcode_edit_qr_code` | qrcode edit qr code |
| `qrcode_get_qrcode` | qrcode get qrcode |
| `qrcode_get_qrcode_options` | qrcode get qrcode options |
| `qrcode_get_qrcodes` | qrcode get qrcodes |
| `qrcode_upload_qrcode_image` | qrcode upload qrcode image |
| `shortlinks_add_tags` | shortlinks add tags |
| `shortlinks_bulk_create_shortlinks` | shortlinks bulk create shortlinks |
| `shortlinks_bulk_delete_shortlinks` | shortlinks bulk delete shortlinks |
| `shortlinks_bulk_edit` | shortlinks bulk edit |
| `shortlinks_bulk_update_shortlinks` | shortlinks bulk update shortlinks |
| `shortlinks_create_dynamic_link` | shortlinks create dynamic link |
| `shortlinks_create_shortlink` | shortlinks create shortlink |
| `shortlinks_get_dynamic_links` | shortlinks get dynamic links |
| `shortlinks_get_shortlink` | shortlinks get shortlink |
| `shortlinks_get_shortlinks` | shortlinks get shortlinks |
| `shortlinks_remove_tags` | shortlinks remove tags |
| `shortlinks_search_shortlinks` | shortlinks search shortlinks |
| `shortlinks_update_dynamic_link` | shortlinks update dynamic link |
| `shortlinks_update_shortlink` | shortlinks update shortlink |
| `shortlinks_upload_preview_image` | shortlinks upload preview image |
| `tags_add_tags` | tags add tags |
| `tags_get_all_tags` | tags get all tags |
| `tags_remove_tags` | tags remove tags |
| `utm_templates_bulk_delete_utm_templates` | utm templates bulk delete utm templates |
| `utm_templates_create_utm_template` | utm templates create utm template |
| `utm_templates_get_utm_templates` | utm templates get utm templates |
| `utm_templates_update_utm_template` | utm templates update utm template |

## Docs

- Website: https://dashlink.ai
- MCP Server: https://mcp.dashlink.ai/mcp

Logo is the Dashlink logo from the vendor's plugin submission.

## License

MIT
