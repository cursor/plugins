# Leadpages

Cursor plugin that connects agents to [Leadpages](https://leadpages.com), the landing page and website builder, through Leadpages' official remote [Model Context Protocol](https://modelcontextprotocol.io/) server (the sign-in-required Account MCP).

Create, edit, and publish landing pages and multi-page sites, manage blogs, blog posts, and post templates, apply and extract brand kits, upload and reuse assets, read form submissions and wire form automations to connected integrations, and review heatmap, dynamic text, and personalization data for the signed-in Leadpages account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Leadpages**.
3. Click **Install**, then complete the Leadpages sign-in prompt and authorize the connection.

Or run `/add-plugin leadpages` in chat.

## MCP

```json
{
  "mcpServers": {
    "leadpages": {
      "type": "http",
      "url": "https://mcp.leadpages.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Leadpages' authorization server at `mcp.leadpages.com`; the sign-in and consent page is on `leadpages.com`. Cursor registers itself and prompts for Leadpages sign-in when the plugin connects, so there is no API key or client ID to configure. The server offers the `leads:read`, `leads:export`, `pages:read`, `pages:write`, `sites:read`, `sites:write`, `blogs:read`, `blogs:write`, `ads:read`, and `ads:write` scopes. Each user signs in with their own Leadpages account, and the connection has the same access as that user in their organizations.

Leadpages also publishes a separate public MCP at `https://leadpages.com/api/business-mcp` for product questions without an account; this plugin does not use it.

## Before you connect

You need a Leadpages account. Every plan includes all MCP tools, but plans differ in limits and features: page, site, blog, brand kit, and custom domain counts, asset size and storage, and monthly AI credits. Custom slugs, additional blogs, heatmaps, and A/B testing need a paid plan with those features, and publishing or scheduling depends on your plan and your role in the workspace. See [Plan limits](https://leadpages.com/developers/docs/plan-limits).

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Pages | `list_pages`, `get_page` | `create_page`, `edit_page`, `update_page`, `delete_page`, `update_page_seo`, `set_page_favicon`, `move_page_to_site` |
| Sites | `list_sites` | `create_site`, `update_site` |
| Blogs | `list_blogs`, `get_blog`, `list_blog_posts`, `get_blog_post`, `list_blog_templates`, `get_blog_landing` | `create_blog`, `update_blog`, `delete_blog`, `create_blog_post`, `edit_blog_post`, `delete_blog_post`, `create_blog_template`, `update_blog_template`, `delete_blog_template`, `update_blog_landing`, `remove_blog_landing`, `import_blog_asset`, `upload_blog_asset` |
| Assets | `list_assets`, `list_library_assets` | `create_asset_upload`, `complete_asset_upload`, `import_asset_from_url`, `upload_asset`, `upload_library_asset`, `delete_library_asset` |
| Brand kits | `list_brand_kits`, `get_brand_kit`, `extract_brand_from_url` | `create_brand_kit`, `update_brand_kit` |
| Leads & forms | `list_page_leads`, `count_page_leads`, `export_page_leads`, `list_page_forms`, `list_integrations`, `get_integration_fields`, `list_automations` | `create_form_automation`, `connect_form_integration`, `set_automation_enabled` |
| Optimization | `get_page_heatmap`, `list_page_text_replacements`, `get_page_personalization` | `set_page_text_replacement`, `create_personalized_variant`, `update_personalized_variant`, `configure_page_personalization` |
| Utility | `list_organizations`, `get_onboarding_status`, `analyze_url` | — |

Leadpages documents 64 tools across these eight groups at the time of writing. The hosted server is the source of truth for tool names and schemas; see the [MCP tools reference](https://leadpages.com/developers/docs/mcp-tools-pages) for the current list. Call `get_onboarding_status` or `list_pages` as a read-only smoke test after connecting.

## Notes

- `create_page` publishes immediately: the agent generates the HTML and the page goes live at the returned URL. Review the HTML or ask for a draft-style iteration before publishing anything customer-facing. `update_page` replaces the whole page; prefer `edit_page` for small text changes.
- `delete_page`, `delete_blog`, `delete_blog_post`, `delete_blog_template`, and `delete_library_asset` are permanent.
- `create_blog_post` saves a draft by default; set `status` to `PUBLISHED` or `SCHEDULED` to publish or schedule.
- `list_page_leads` and `export_page_leads` return personal data from form submissions; `export_page_leads` needs an editing role in the workspace. `count_page_leads` returns totals only.
- Form automations start paused with no actions and send nothing until an integration action is attached and the automation is switched on. Integrations themselves are connected in the Leadpages app; the server never returns credentials.
- `update_personalized_variant` on an active variant and `configure_page_personalization` change what live visitors see, and automatic personalization spends AI credits; the server asks for confirmation before those calls.
- Have the agent call `list_organizations` first if you belong to more than one organization; create tools target your default organization unless `organizationId` is given.
- Revoke access by disconnecting the plugin in Cursor, or from your Leadpages account settings.

## Docs

- Leadpages MCP server: https://leadpages.com/developers/docs/mcp-server
- Connect an AI client: https://leadpages.com/developers/docs/connect-an-ai-client
- MCP tools reference: https://leadpages.com/developers/docs/mcp-tools-pages
- Plan limits: https://leadpages.com/developers/docs/plan-limits
- Server URL: https://mcp.leadpages.com/mcp

Logo is Leadpages' official square mark, the icon published on leadpages.com.

## License

MIT
