# Owlixi

Cursor plugin that connects agents to [Owlixi](https://owlixi.com) through Owlixi's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask your assistant who called, review bookings and leads, and update your Owlixi AI receptionist, booking settings, chatbot knowledge base and chat widget.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Owlixi**.
3. Click **Install**, then complete the Owlixi sign-in prompt.

Or run `/add-plugin owlixi` in chat.

## MCP

```json
{
  "mcpServers": {
    "owlixi": {
      "type": "http",
      "url": "https://owlixi.com/mcp"
    }
  }
}
```

Owlixi supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Owlixi account.

## What agents can do

| Category | Tools |
| --- | --- |
| Business | `get_business_overview`, `update_business_settings` |
| Calls and conversations | `list_calls`, `get_call_details`, `list_recent_conversations`, `list_leads` |
| Bookings | `list_bookings`, `create_booking`, `update_booking_status`, `get_available_slots`, `get_booking_catalog`, `update_booking_catalog`, `get_booking_settings`, `update_booking_settings` |
| Receptionist | `get_receptionist_settings`, `update_receptionist_settings` |
| Knowledge base and scripts | `get_knowledge_and_scripts`, `update_knowledge_base`, `upsert_bot_script` |
| Chat widget | `get_widget_settings`, `update_widget_settings`, `generate_launcher_icon`, `upload_image` |
| Notifications | `get_notification_channels`, `update_notification_channels` |

## Docs

- Website: https://owlixi.com
- Server URL: https://owlixi.com/mcp

Logo is the Owlixi logo from the vendor's plugin submission.

## License

MIT
