# Weddingkart

Cursor plugin that connects agents to [Weddingkart](https://www.weddingkart.co/ai) through Weddingkart's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your wedding's guests, RSVPs, travel, rooms and announcements, answered from live Weddingkart data. For wedding planners, event managers and couples who already use Weddingkart. Read-only: it cannot send messages, change anything or take payments.

## Install

In Cursor, open **Settings -> Plugins**, search for **Weddingkart**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin weddingkart`.

## MCP

```json
{
  "mcpServers": {
    "weddingkart": {
      "type": "http",
      "url": "https://mcp.weddingkart.co/mcp"
    }
  }
}
```

Weddingkart supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_my_weddings` | List weddings accessible to the signed-in account |
| `wedding_overview` | Get a high-level overview of a wedding |
| `list_guests` | List guests for a wedding |
| `count_guests` | Count guests matching filters |
| `event_guests` | List guests attending a specific wedding event |
| `rsvp_changes` | View recent RSVP status changes |
| `activity_log` | View recent wedding activity log entries |
| `list_events` | List scheduled events for a wedding |
| `list_groups` | List guest groups for a wedding |
| `list_team` | List wedding team members and roles |
| `list_tickets` | List travel tickets recorded for guests |
| `list_id_cards` | List guest ID card records |
| `list_announcements` | List wedding announcements |
| `announcement_recipients` | List recipients for a wedding announcement |
| `guest_messages_received` | View messages received from guests |
| `needs_attention` | List items and guests needing attention |
| `food_preferences` | View guest food and dietary preferences |
| `gifts_status` | View guest gift records and status |
| `guest_details` | Get detailed information for a specific guest |
| `recent_chats` | List recent guest chat threads |
| `search_chats` | Search across guest chat messages |
| `room_assignments` | View hotel room assignments for guests |
| `rooming_overview` | Get a summary of room allocations and occupancy |
| `guests_without_room` | List guests who do not yet have a room assigned |
| `travel_summary` | Get a summary of guest travel arrivals and departures |
| `ticket_passengers_by_guest` | View travel ticket passengers grouped by guest |
| `list_guest_sheets` | List imported guest sheets |
| `compare_guest_sheet` | Compare guest sheet entries against current guest records |
| `wedding_settings` | View configuration and settings for a wedding |
| `app_help` | Get Weddingkart app help topics |
| `app_prices` | View Weddingkart pricing information |
| `app_facts` | View general Weddingkart product facts |
| `read_help_page` | Read a Weddingkart help page |

## Docs

- Website: https://www.weddingkart.co/ai
- MCP Server URL: https://mcp.weddingkart.co/mcp

Logo is the Weddingkart logo from the vendor's plugin submission.

## License

MIT
