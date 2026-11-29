# Bitly

Cursor plugin that connects agents to [Bitly](https://bitly.com), the link management platform, through Bitly's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create short links with custom back-halves, titles, and tags; update destinations; generate and customize QR Codes; pull click, scan, and engagement analytics for a link, a QR Code, or a whole group; manage groups and custom domains; run bulk uploads and data exports; and build Bitly Sites (link-in-bio pages) in the signed-in Bitly account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Bitly**.
3. Click **Install**, then complete the Bitly sign-in prompt and authorize access to your account.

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

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Bitly's authorization server (issuer `https://api-ssl.bitly.com`, registration at `/oauth/register`, token endpoint at `/oauth/access_token`); the sign-in and consent page is `https://bitly.com/oauth/authorize`. Cursor registers itself and prompts for Bitly sign-in when the plugin connects, so there is no API key or client ID to configure. Bitly documents the OAuth scope as `mcp.all`. Each user signs in with their own Bitly account, and the connection has the same access as that user.

Bitly also accepts a personal API token (`Authorization: Bearer …`) from [bitly.com/settings/api](https://bitly.com/settings/api) for clients without OAuth; this plugin uses the OAuth flow instead.

## Before you connect

You need a Bitly account. Bitly's support article says the MCP Server is available with some paid plans, and several tools depend on plan features: custom domains, complimentary domain registration, bulk uploads, QR Code customization, and grid or carousel containers on Bitly Sites. `bitly_get_plan_limits` reports what the organization's plan allows and how much is used.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Short links | `bitly_get_short_link_details`, `bitly_get_link_destination` | `bitly_create_short_link`, `bitly_create_short_link_with_qr`, `bitly_update_short_link`, `bitly_delete_short_link` |
| Analytics | `bitly_get_link_analytics`, `bitly_get_group_analytics`, `bitly_get_qr_code_analytics`, `bitly_get_site_analytics` | — |
| QR Codes | `bitly_get_qr_code`, `bitly_get_qr_code_image`, `bitly_get_group_qr_codes` | `bitly_create_qr_code`, `bitly_update_qr_code` |
| User, organizations & groups | `bitly_get_user`, `bitly_get_organizations`, `bitly_get_plan_limits`, `bitly_get_groups`, `bitly_get_group_details`, `bitly_get_group_preferences`, `bitly_get_group_short_links`, `bitly_get_group_short_links_sorted` | `bitly_update_group`, `bitly_update_group_preferences`, `bitly_update_group_short_links` |
| Custom domains | `bitly_get_custom_domains`, `bitly_get_organization_custom_domains`, `bitly_get_custom_domain_details`, `bitly_get_custom_domain_dns`, `bitly_search_available_domains`, `bitly_get_domain_agreements`, `bitly_get_custom_link_details` | `bitly_prevalidate_custom_domain`, `bitly_create_custom_domain`, `bitly_create_complimentary_domain`, `bitly_update_custom_domain` |
| Bulk uploads & export | `bitly_get_bulk_upload`, `bitly_get_bulk_uploads`, `bitly_export_data` | `bitly_create_bulk_upload` |
| Bitly Sites | `bitly_get_site`, `bitly_get_group_sites`, `bitly_get_site_templates` | `bitly_create_site`, `bitly_update_site`, `bitly_delete_site`, `bitly_publish_site`, `bitly_discard_site_draft`, `bitly_clone_site`, `bitly_apply_site_template`, `bitly_update_site_appearance`, `bitly_create_site_container`, `bitly_create_site_block`, `bitly_update_site_block`, `bitly_delete_site_block`, `bitly_prevalidate_site_button`, `bitly_create_site_image`, `bitly_delete_site_redirect` |

Bitly's tools reference listed 59 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see the [MCP Tools Reference](https://dev.bitly.com/bitly-mcp/using-the-bitly-mcp-server/mcp-tools-reference/) for the current list. Call `bitly_get_user` as a read-only smoke test after connecting; it returns the Bitly user for the connection.

## Notes

- Many tools take a `group_guid` or `organization_guid`. Have the agent call `bitly_get_groups` and `bitly_get_organizations` at the start of a session.
- `bitly_delete_short_link` permanently deletes a link and only works on links that have never been edited; `bitly_delete_site` takes a live Bitly Site down. Neither can be undone, so review what the agent proposes before confirming.
- `bitly_create_complimentary_domain` registers a real domain against the organization's complimentary domain allowance after the user accepts Bitly's Domain Name Use Agreement; the registration cannot be undone and DNS setup can take 24 to 48 hours.
- Bitly Site edits are saved to a draft and go live only when `bitly_publish_site` is called; `bitly_discard_site_draft` reverts to the published version.
- `bitly_get_qr_code_image` returns a base64 data URI rather than a URL; to view or download the image, use the QR Code details page returned by `bitly_get_qr_code` or `bitly_create_qr_code`.
- `bitly_get_link_destination` works for any bitlink, including links you do not own; every other tool is scoped to your account.
- Analytics tools take a `dimension` (and, for groups and Sites, a `dataset`) that selects the report. The `agentic_traffic` dimension counts clicks from AI agents separately from regular click totals.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Bitly MCP Server quickstart: https://dev.bitly.com/bitly-mcp/overview/quickstart/
- Configuration details (OAuth and API token): https://dev.bitly.com/bitly-mcp/using-the-bitly-mcp-server/configuration-details/
- MCP Tools Reference: https://dev.bitly.com/bitly-mcp/using-the-bitly-mcp-server/mcp-tools-reference/
- MCP changelog: https://dev.bitly.com/bitly-mcp/overview/mcp-changelog/
- What is the Bitly MCP Server? (support): https://support.bitly.com/hc/en-us/articles/44149601528205-What-is-the-Bitly-MCP-Server
- Server URL: https://api-ssl.bitly.com/v4/mcp

Logo is Bitly's official orange "b" logomark, rendered from the vector mark published on bitly.com.

## License

MIT
