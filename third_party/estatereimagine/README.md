# EstateReimagine

Cursor plugin that connects agents to [EstateReimagine](https://estatereimagine.com) through EstateReimagine's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

EstateReimagine lets agents manage their listings from Grok Bot. Open the staging studio to stage an empty room in one of nine interior styles, visualise a renovation, enhance photos, score photo quality and write listing descriptions in the tone they want. Results are saved.

## Install

In Cursor, open **Settings -> Plugins**, search for **EstateReimagine**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin estatereimagine
```

## MCP

```json
{
  "mcpServers": {
    "estatereimagine": {
      "type": "http",
      "url": "https://mcp.estatereimagine.com/mcp"
    }
  }
}
```

EstateReimagine supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own EstateReimagine account.

## What agents can do

| Tool |
| --- |
| `add_lead_note` |
| `create_capture_surface` |
| `create_listing` |
| `create_listing_presentation` |
| `create_listing_video` |
| `create_market_update` |
| `create_presenter_video` |
| `create_short_link` |
| `create_testimonial_graphic` |
| `decide_approval` |
| `delete_listing` |
| `delete_presenter_likeness` |
| `enhance_photos` |
| `generate_angles` |
| `generate_listing_copy` |
| `generate_listing_titles` |
| `generate_marketing_kit` |
| `generate_video_script` |
| `get_agent_analytics` |
| `get_brand_kit` |
| `get_client_calendar` |
| `get_content_calendar` |
| `get_credit_quote` |
| `get_generation_status` |
| `get_job_status` |
| `get_lead` |
| `get_listing` |
| `get_listing_analytics` |
| `get_listing_audit_trail` |
| `get_org_usage` |
| `get_presentation` |
| `get_presenter_video` |
| `get_recommendations` |
| `get_seller_report` |
| `get_staging_project` |
| `get_user_profile` |
| `invite_org_member` |
| `list_leads` |
| `list_listings` |
| `list_org_members` |
| `list_organizations` |
| `list_pending_approvals` |
| `list_presentations` |
| `list_presenter_likenesses` |
| `list_staging_projects` |
| `quote_autopilot` |
| `record_presentation_outcome` |
| `render_listing_gallery` |
| `render_marketing_view` |
| `render_staging_studio` |
| `renovate_room` |
| `request_photo_approval` |
| `run_autopilot` |
| `schedule_content_item` |
| `score_photo` |
| `stage_photo` |

## Docs

- Website: https://estatereimagine.com
- MCP Server: https://mcp.estatereimagine.com/mcp

Logo is the EstateReimagine logo from the vendor's plugin submission.

## License

MIT
