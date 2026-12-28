# MyTripDude

Cursor plugin that connects agents to [MyTripDude](https://mytripdude.com/mcp) through MyTripDude's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Plan trips by chatting. MyTripDude creates trips, plans each day, saves hotels and transport, tracks expenses against your budget, and keeps packing lists, reminders and notes. Everything also appears on the MyTripDude website and Android app. New trips, bookings and expenses are shown as a preview before they are saved. It cannot delete trips or book or pay for anything. A free MyTripDude account is needed.

## Install

Open Cursor Settings -> Plugins, search for **MyTripDude**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin mytripdude`.

## MCP

```json
{
  "mcpServers": {
    "mytripdude": {
      "type": "http",
      "url": "https://mcp.mytripdude.com/mcp"
    }
  }
}
```

MyTripDude supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own MyTripDude account.

## What agents can do

### Read trips, itineraries, and notes

| Tool | Description |
| --- | --- |
| `list_trips` | List your own trips and trips shared with you, latest start date first |
| `get_itinerary` | Get the day-by-day plan of one trip including places, check-ins, and departures |
| `get_bookings` | Get saved hotels and transport with times, references, and notes |
| `get_checklists` | Get packing and to-do checklists with completion status |
| `get_checklist_templates` | Get reusable checklist templates and their items |
| `get_notes` | Get your notes and shared notes (locked notes return without text) |
| `get_places` | Get saved places with area, opening hours, entry fee, rating, and notes |
| `get_reminders` | Get a trip's reminders and completion status |
| `search_expenses` | Search spending, remaining budget, and expenses by date, category, or text |
| `describe_trip_data` | Inspect trip data tables, columns, joins, and value meanings |
| `query_trip_data` | Run a read-only SQL SELECT across your own and shared trips |

### Plan and update trips

| Tool | Description |
| --- | --- |
| `create_trip` | Create a new trip with dates and budget (preview before save) |
| `edit_trip` | Edit a trip's name, dates, or budget |
| `add_hotel` | Save a hotel booking to a trip |
| `edit_hotel` | Edit a saved hotel booking |
| `add_transport` | Save a transport booking to a trip |
| `edit_transport` | Edit a saved transport booking |
| `add_places` | Save places to a trip |
| `add_places_to_day` | Assign saved places to a specific day |
| `edit_place` | Edit a saved place |
| `add_expense` | Record an expense against a trip budget |
| `edit_expense` | Edit a recorded expense |
| `add_reminder` | Add a reminder to a trip |
| `mark_reminder_done` | Mark a trip reminder as done |
| `update_note` | Add, edit, remove lines in a note, or lock a note |
| `add_checklist_items` | Add items to a trip checklist |
| `update_checklist` | Add, tick, or rename checklist items |
| `add_template_items` | Add items to a checklist template |
| `update_checklist_template` | Update a checklist template |
| `request_booking_upload` | Create a private link to upload a booking PDF |

## Docs

- Website: https://mytripdude.com/mcp
- MCP server URL: https://mcp.mytripdude.com/mcp

Logo is the MyTripDude logo from the vendor's plugin submission.

## License

MIT
