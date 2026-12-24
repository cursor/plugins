# SimpleDock

Cursor plugin that connects agents to [SimpleDock](https://simpledock.ai) through SimpleDock's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

SimpleDock is dock appointment scheduling for warehouses, distribution centers, and 3PLs. It's free for one location. This plugin lets Grok run a facility's dock schedule in conversation: check which slots are open on a date, book, reschedule, or cancel truck appointments, approve or reject pending carrier bookings, mark trucks as arrived, and answer questions like "what's happening at the dock today?" with carrier, time, door, and status. It can also set up a new facility (hours, appointment types, doors) in one step and give back a booking link that carriers use without creating an account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **SimpleDock**.
3. Click **Install**, then complete the SimpleDock sign-in prompt.

Or run `/add-plugin simpledock` in chat.

## MCP

```json
{
  "mcpServers": {
    "simpledock": {
      "type": "http",
      "url": "https://simpledock.ai/api/v1/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through SimpleDock sign-in at `simpledock.ai`. SimpleDock supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own SimpleDock account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `get_locations`, `search_appointments`, `get_availability`, `get_analytics`, `get_account_status`, `create_appointment`, `update_appointment`, `manage_location`, `manage_appointment_type`, `manage_door`, `manage_booking_question`, `manage_account` |

## Docs

- Website: https://simpledock.ai
- Server URL: https://simpledock.ai/api/v1/mcp

Logo is the SimpleDock logo from the vendor's plugin submission.

## License

MIT
