# Bitly

Cursor plugin that connects agents to [Bitly](https://bitly.com/) through Bitly's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create, share, and track links and QR Codes with Bitly, so you can see what's working across every campaign. Brand your short links and customize your QR Codes, then update their destinations anytime. Ask how they're performing and get clear cross-channel analytics, without leaving the conversation.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Bitly**.
3. Click **Install**, then complete the Bitly sign-in prompt.

Or run `/add-plugin bitly` in chat.

## MCP

```json
{
  "mcpServers": {
    "bitly": {
      "type": "http",
      "url": "https://api-ssl.bitly.com/v4/mcp"
    }
  }
}
```

Bitly supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Bitly account.

## What agents can do

### Short Links

| Tool | Description |
| --- | --- |
| `bitly_create_short_link` | Create a short link |
| `bitly_create_short_link_with_qr` | Create a short link with a QR Code |
| `bitly_get_short_link_details` | Get short link details |
| `bitly_get_custom_link_details` | Get custom link details |
| `bitly_get_link_destination` | Get the destination of a short link |
| `bitly_get_link_analytics` | Get analytics for a short link |
| `bitly_update_short_link` | Update a short link |
| `bitly_update_group_short_links` | Update short links in a group |
| `bitly_delete_short_link` | Delete a short link |
| `bitly_get_group_short_links` | List short links in a group |
| `bitly_get_group_short_links_sorted` | List short links in a group in sorted order |
| `bitly_create_bulk_upload` | Create a bulk link upload |
| `bitly_get_bulk_upload` | Get details of a bulk upload |
| `bitly_get_bulk_uploads` | List bulk uploads |

### QR Codes

| Tool | Description |
| --- | --- |
| `bitly_create_qr_code` | Create a QR Code |
| `bitly_get_qr_code` | Get QR Code details |
| `bitly_get_qr_code_image` | Get a QR Code image |
| `bitly_get_qr_code_analytics` | Get analytics for a QR Code |
| `bitly_update_qr_code` | Update a QR Code |
| `bitly_get_group_qr_codes` | List QR Codes in a group |

### Sites

| Tool | Description |
| --- | --- |
| `bitly_get_group_sites` | List sites in a group |
| `bitly_get_site` | Get site details |
| `bitly_get_site_analytics` | Get analytics for a site |
| `bitly_get_site_templates` | List site templates |
| `bitly_create_site` | Create a site |
| `bitly_clone_site` | Clone a site |
| `bitly_apply_site_template` | Apply a template to a site |
| `bitly_update_site` | Update a site |
| `bitly_update_site_appearance` | Update a site's appearance |
| `bitly_create_site_block` | Add a block to a site |
| `bitly_update_site_block` | Update a site block |
| `bitly_delete_site_block` | Delete a site block |
| `bitly_create_site_container` | Add a container to a site |
| `bitly_create_site_image` | Add an image to a site |
| `bitly_prevalidate_site_button` | Check a site button before saving it |
| `bitly_publish_site` | Publish a site |
| `bitly_discard_site_draft` | Discard a site's draft changes |
| `bitly_delete_site_redirect` | Delete a site redirect |
| `bitly_delete_site` | Delete a site |

### Custom Domains

| Tool | Description |
| --- | --- |
| `bitly_search_available_domains` | Search for available domains |
| `bitly_get_domain_agreements` | Get domain registration agreements |
| `bitly_prevalidate_custom_domain` | Check a custom domain before adding it |
| `bitly_create_custom_domain` | Add a custom domain |
| `bitly_create_complimentary_domain` | Create a complimentary domain |
| `bitly_get_custom_domains` | List custom domains |
| `bitly_get_organization_custom_domains` | List an organization's custom domains |
| `bitly_get_custom_domain_details` | Get custom domain details |
| `bitly_get_custom_domain_dns` | Get DNS details for a custom domain |
| `bitly_update_custom_domain` | Update a custom domain |

### Groups, Organizations & Account

| Tool | Description |
| --- | --- |
| `bitly_get_groups` | List groups |
| `bitly_get_group_details` | Get group details |
| `bitly_get_group_analytics` | Get analytics for a group |
| `bitly_get_group_preferences` | Get group preferences |
| `bitly_update_group` | Update a group |
| `bitly_update_group_preferences` | Update group preferences |
| `bitly_get_organizations` | List organizations |
| `bitly_get_plan_limits` | Get plan limits |
| `bitly_get_user` | Get the signed-in user's details |
| `bitly_get_skills` | Get available Bitly skills |
| `bitly_export_data` | Export Bitly data |

## Docs

- Website: https://bitly.com/
- Server URL: https://api-ssl.bitly.com/v4/mcp

Logo is the Bitly logo from the vendor's plugin submission.

## License

MIT
