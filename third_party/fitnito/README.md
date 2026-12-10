# Fitnito

Cursor plugin that connects agents to [Fitnito](https://fitnito.com) through Fitnito's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Gym software for independent gyms and studios. Run your schedule, members and bookings from chat.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Fitnito**.
3. Click **Install**, then complete the Fitnito sign-in prompt.

Or run `/add-plugin fitnito` in chat.

## MCP

```json
{
  "mcpServers": {
    "fitnito": {
      "type": "http",
      "url": "https://mcp.fitnito.com"
    }
  }
}
```

Auth is OAuth with PKCE through Fitnito sign-in at `app.fitnito.com`. Fitnito supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Fitnito account.

## What agents can do

| Category | Tools |
| --- | --- |
| Gym setup | `list_my_gyms`, `get_gym_overview`, `update_business_profile`, `update_gym_settings`, `update_booking_site_content`, `create_location`, `update_location`, `create_program`, `update_program` |
| Staff | `assign_owner_as_staff`, `add_staff_member`, `update_staff`, `assign_coach` |
| Schedule and sessions | `get_schedule`, `schedule.today`, `schedule.beside`, `schedule_session`, `list_upcoming_sessions`, `update_session`, `cancel_session`, `update_recurring_session`, `cancel_recurring_session`, `update_recurring_capacity`, `update_recurring_starts_on` |
| Clients and bookings | `add_client`, `update_client`, `lookup_client`, `client_overview`, `book_client`, `unbook_client`, `mark_no_show`, `undo_no_show`, `waive_late_cancel`, `adjust_pass`, `link_dependent`, `unlink_dependent`, `send_welcome_email`, `send_password_reset` |
| Client views | `list_client_views`, `create_client_view`, `update_client_view`, `delete_client_view` |
| Passes, plans, and packs | `create_pass_type`, `update_pass_type`, `create_membership_plan`, `update_membership_plan`, `create_visit_pack`, `update_visit_pack`, `create_sellable_pass`, `list_products`, `archive_product`, `list_member_invoices` |
| Insights and help | `insights`, `whats_new`, `fitnito.mentions`, `search_help`, `contact_support` |
| Members | `member_schedule`, `member_book`, `member_cancel_booking`, `member_family`, `member_access`, `member_profile`, `member_documents`, `member_notifications`, `member_search_help` |

## Docs

- Website: https://fitnito.com
- Server URL: https://mcp.fitnito.com

Logo is the Fitnito logo from the vendor's plugin submission.

## License

MIT
