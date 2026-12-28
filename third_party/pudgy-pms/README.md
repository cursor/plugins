# Pudgy PMS

Cursor plugin that connects agents to [Pudgy PMS](https://www.pudgyaipms.com) through Pudgy PMS's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect your hotel's Pudgy PMS account to view live occupancy, arrivals, departures, housekeeping status, guest messages, and reviews right inside Grok. Front-desk staff with edit permissions can also check guests in and out, assign rooms, create or update bookings, and manage restaurant and conference reservations.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Pudgy PMS**.
3. Click **Install**, then complete the Pudgy PMS sign-in prompt.

Or run `/add-plugin pudgy-pms` in chat.

## MCP

```json
{
  "mcpServers": {
    "pudgy-pms": {
      "type": "http",
      "url": "https://mcp.pudgyaipms.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Pudgy PMS sign-in. Pudgy PMS supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Pudgy PMS account.

## What agents can do

| Category | Tools |
| --- | --- |
| Property & Bookings | `get_property_overview`, `get_room_availability`, `search_bookings`, `get_booking_details`, `list_arrivals_departures`, `list_group_bookings`, `list_restaurant_bookings`, `list_conference_bookings` |
| Housekeeping & Operations | `get_housekeeping_board`, `get_housekeeping_report`, `list_housekeeping_status`, `get_staff_and_hiring`, `get_customise_and_settings` |
| Revenue & Accounting | `get_accounting_summary`, `get_accounting_extra`, `get_bulk_invoicing_data`, `list_room_charges`, `get_rates_and_competitors`, `get_revenue_manager_data`, `get_reports_data`, `get_marketing_overview` |
| Guest Comms & AI | `list_guest_messages`, `list_draft_emails`, `list_recent_reviews`, `list_ai_answerers`, `get_ai_integrations_status`, `ask_ai_assistant` |

## Docs

- Website: https://www.pudgyaipms.com
- Server URL: https://mcp.pudgyaipms.com/mcp

Logo is the Pudgy PMS logo from the vendor's plugin submission.

## License

MIT
