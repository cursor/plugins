# Tripsy LLC

Cursor plugin that connects agents to [Tripsy LLC](https://tripsy.app) through Tripsy LLC's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Tripsy connects AI assistants to your travel plans. View and manage trips, activities, accommodations, transportation, expenses, and travel documents, with an interactive day-by-day itinerary viewer.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Tripsy LLC**.
3. Click **Install**, then complete the Tripsy LLC sign-in prompt.

Or run `/add-plugin tripsy` in chat.

## MCP

```json
{
  "mcpServers": {
    "tripsy": {
      "type": "http",
      "url": "https://mcp.tripsy.app"
    }
  }
}
```

Auth is OAuth with PKCE through Tripsy LLC sign-in at `mcp.tripsy.app`. Tripsy LLC supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Tripsy LLC account.

## What agents can do

| Category | Tools |
| --- | --- |
| Activities | `tripsy_activities_create`, `tripsy_activities_delete`, `tripsy_activities_list`, `tripsy_activities_show`, `tripsy_activities_update` |
| Categories | `tripsy_categories_create`, `tripsy_categories_delete`, `tripsy_categories_list`, `tripsy_categories_show`, `tripsy_categories_update` |
| Collaborators | `tripsy_collaborators_delete`, `tripsy_collaborators_invite`, `tripsy_collaborators_list`, `tripsy_collaborators_update` |
| Documents | `tripsy_documents_attach`, `tripsy_documents_delete`, `tripsy_documents_get`, `tripsy_documents_list`, `tripsy_documents_show`, `tripsy_documents_update`, `tripsy_documents_upload`, `tripsy_documents_upload_prepare` |
| Emails | `tripsy_emails_list`, `tripsy_emails_show` |
| Expenses | `tripsy_expenses_create`, `tripsy_expenses_delete`, `tripsy_expenses_list`, `tripsy_expenses_show`, `tripsy_expenses_update` |
| Hostings | `tripsy_hostings_create`, `tripsy_hostings_delete`, `tripsy_hostings_list`, `tripsy_hostings_show`, `tripsy_hostings_update` |
| Inbox | `tripsy_inbox_delete`, `tripsy_inbox_list`, `tripsy_inbox_show`, `tripsy_inbox_update` |
| Me | `tripsy_me_show`, `tripsy_me_update` |
| Transportations | `tripsy_transportations_create`, `tripsy_transportations_delete`, `tripsy_transportations_list`, `tripsy_transportations_show`, `tripsy_transportations_update` |
| Trips | `tripsy_trips_create`, `tripsy_trips_delete`, `tripsy_trips_following_list`, `tripsy_trips_list`, `tripsy_trips_show`, `tripsy_trips_update` |
| Other | `tripsy_guests_favorites_list`, `tripsy_itinerary_guidance`, `tripsy_status` |

## Docs

- Website: https://tripsy.app
- Server URL: https://mcp.tripsy.app

Logo is the Tripsy LLC logo from the vendor's plugin submission.

## License

MIT
