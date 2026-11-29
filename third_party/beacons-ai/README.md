# Beacons AI

Cursor plugin that connects agents to [Beacons](https://beacons.ai), the creator platform for link-in-bio pages, media kits, storefronts, and brand deals, through Beacons' official remote [Model Context Protocol](https://modelcontextprotocol.io/) server (the Beacons Creator MCP).

Read and edit the signed-in creator's link-in-bio pages, blocks, links, and appearance; update media kits; manage store products, orders, and discount codes; read link, sales, and audience analytics plus connected social stats; review brand deals and their email threads; create draft invoices; configure Instagram Smart Replies; and, for paid Beacons for Managers organizations, work with rosters, creator profiles, pitch materials, and campaign reports.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Beacons AI**.
3. Click **Install**, then complete the Beacons sign-in prompt and authorize access to your account.

Or run `/add-plugin beacons-ai` in chat.

In Grok Bot, open **Settings → Plugins**, install **Beacons AI**, and complete the same Beacons sign-in.

## MCP

```json
{
  "mcpServers": {
    "beacons-ai": {
      "type": "http",
      "url": "https://beacons.ai/api/v001/creator/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Beacons' own authorization server at `beacons.ai` (authorize at `/api/v001/oauth/authorize`, token at `/api/v001/oauth/token`, registration at `/api/v001/oauth/register`). Cursor registers itself and prompts for Beacons sign-in when the plugin connects, so there is no API key or client ID to configure. The server advertises a single scope, `mcp:read`, and the `authorization_code` grant only (no refresh tokens), so you may be asked to sign in again when a token expires. Each user signs in with their own Beacons account, and the connection has the same access as that user in Beacons.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Beacons' registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

## Before you connect

You need a Beacons account. Creator tools work for every account; organization tools (rosters, creator CRM, pitch materials, agency media kits, campaign reports) need a paid Beacons for Managers organization and are hidden otherwise. What the agent can read and change follows your Beacons user's access and plan, including limits such as the 100-block allowance across all link-in-bio pages.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Account | `get_account`, `get_public_page_url`, `list_connections`, `get_account_notification_settings` | `set_account_notification_settings`, `send_push_notification` |
| Link in Bio | `get_link_in_bio` | `create_link_in_bio_page`, `set_link_in_bio_page`, `delete_link_in_bio_page`, `create_link_in_bio_block`, `update_link_in_bio_blocks`, `set_link_in_bio_links`, `set_link_in_bio_appearance`, `set_link_in_bio_settings` |
| Media kit | `get_media_kit`, `get_media_kit_link`, `get_pricing_estimate` | `update_media_kit`, `set_media_kit_profile`, `set_media_kit_social`, `set_media_kit_portfolio`, `set_media_kit_design`, `set_media_kit_settings`, `add_media_kit_rate`, `add_media_kit_brand_partner`, `add_media_kit_case_study` |
| Store | `list_store_products`, `get_shop_product`, `list_store_orders`, `list_payouts`, `list_discount_codes`, `get_store_settings` | `update_store_product`, `set_store_product_appearance`, `set_discount_code`, `set_store_settings` |
| Analytics & content | `get_analytics`, `list_creator_platform_posts`, `get_post_comments` | — |
| Brand deals & invoices | `search_brand_deals`, `get_brand_deal`, `get_brand_deal_email_thread`, `get_brand_deal_preferences`, `get_brand_info`, `list_invoices` | `create_invoice` |
| Smart Replies (Instagram) | `list_smart_replies` | `set_smart_reply`, `set_smart_reply_active` |
| Email marketing | `get_email_marketing_settings`, `list_email_marketing_broadcasts`, `list_email_marketing_automations`, `list_email_marketing_groups`, `list_email_marketing_templates` | `set_email_marketing_settings` |
| Links & QR codes | — | `generate_short_link`, `generate_qr_code` |
| Beacons for Managers | `list_organizations`, `get_organization_info`, `list_organization_creators`, `search_organization_creators`, `get_organization_creator_info`, `get_organization_creator_social_stats`, `list_organization_creator_posts`, `get_organization_analytics`, `list_organization_media_kits`, `list_organization_pitch_materials`, `list_organization_reports`, `list_organization_brand_mentions` | `send_organization_creator_invite`, `create_organization_creator`, `update_organization_creator`, `set_organization_info`, `set_organization_brand_kit`, `create_organization_media_kit`, `update_organization_media_kit`, `create_organization_pitch_material`, `update_organization_pitch_material`, `create_organization_report`, `update_organization_report` |
| Feedback | — | `create_gap_report` (tells the Beacons team what the tools could not do) |

The tool set exposed depends on the account and client; public directory listings show between roughly 28 and 75 tools, and the hosted server is the source of truth for tool names and schemas. Call `get_account` as a read-only smoke test after connecting; it returns the Beacons account for the connection.

## Notes

- Link in Bio and media kit edits change live public pages. Read the current state first (`get_link_in_bio`, `get_media_kit`, `get_shop_product`, `get_email_marketing_settings`) and confirm before the agent writes; replace-style writes overwrite what is there.
- Several write tools (adding roster creators, creating pitch materials, custom fields) propose first and only apply after you confirm in chat.
- `create_invoice` creates a draft only; sending an invoice is a separate step in Beacons.
- Organization tools need an `organization_uid` from `list_organizations` and a paid Beacons for Managers plan.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Beacons: https://beacons.ai
- Beacons Help Center: https://help.beacons.ai
- Beacons privacy policy: https://beacons.ai/i/beacons-privacy-policy
- Support: support@beacons.ai
- Server URL: https://beacons.ai/api/v001/creator/mcp

Logo is Beacons' official circled mark, published on cdn.beacons.ai.

## License

MIT
