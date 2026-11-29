# uhomes UK

Cursor plugin that connects agents to [uhomes.com](https://en.uhomes.com/), the student housing marketplace, through uhomes's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find and compare student housing: search near a university, city, neighborhood, or transit stop; filter by budget, room type, commute time, lease term, move-in month, and property brand; read a property's photos, prices, ratings, facilities, policies, and room options; then get a link to the property's uhomes.com page when you are ready to continue booking.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **uhomes UK**.
3. Click **Install**.

Or run `/add-plugin uhomes-uk` in chat.

## MCP

```json
{
  "mcpServers": {
    "uhomes-uk": {
      "type": "http",
      "url": "https://ai.uhomes.com/api/uhomesai/mcp/v1/a3f8b2c1/claude",
      "headers": {
        "X-Cursor-Plugin": "uhomes-uk"
      }
    }
  }
}
```

No authentication is required. The server searches uhomes.com's public listing catalog and is read-only, so there is no account, API key, or sign-in step. The static `X-Cursor-Plugin` header carries no credentials; it tells hosts to treat the server as anonymous. The `/claude` suffix is the path uhomes publishes for this endpoint and is not tied to any one client; the same URL works from Cursor.

## What agents can do

| Area | Tools |
| --- | --- |
| Search | `recommend_properties_v3` |
| Property details | `get_property_detail_v2` |
| Booking link | `get_booking_link_v2` |

- `recommend_properties_v3` takes a `city_name`, `school_name`, or `supplier_name` (property brand) directly, or a `location_type` of `school`, `city`, `neighborhood`, `subway`, `supplier`, `postal_code`, `landmark`, `house`, or `street` with an ID or coordinates. Filters cover budget and budget unit (week, month, day, year), room and property type, walking, transit, cycling, or driving minutes, lease length and flexibility, move-in month, guest count, ensuite or shared bathroom, new, exclusive, must-stay, and short-rent listings, plus `facility_names` (for example `gym`, `laundry`) and `tag_names` (for example `near subway`, `study area`). Sort by `price`, `distance`, `rating`, or `popularity`, or omit `sort_by` for uhomes's composite ranking. Each result already includes price, rating, tags, commute, and a uhomes.com URL; pass `exclude_house_ids` to page through "show me more".
- `get_property_detail_v2` takes a `house_id` from a search result and an optional `fields` list (`info`, `images`, `videos`, `facilities`, `room_types`, `policies`, `fees`, `promotions`, `floor_plan`).
- `get_booking_link_v2` validates a `house_id` and returns a tracked link to that property's uhomes.com page.

All three tools accept a `locale` (BCP-47, default `en-US`) so results come back in the language the user writes in.

The server listed 3 tools at the time of writing, all annotated read-only and idempotent, and is the source of truth for tool names and schemas.

## Notes

- Call `recommend_properties_v3` first; names are resolved to IDs on the server, so there is no separate lookup step. Only call `get_property_detail_v2` when the user asks about one specific property, not for every listing in a result.
- Catalog prices and availability are informational. Nothing is booked, paid, or reserved through this connection; booking happens on the property's uhomes.com page.
- The server describes itself as covering uhomes.com rental listings worldwide, so searches are not limited to UK cities and universities.

## Docs

- uhomes.com: https://en.uhomes.com/
- Server URL: https://ai.uhomes.com/api/uhomesai/mcp/v1/a3f8b2c1/claude

Logo is the uhomes.com wordmark on its coral background, as published on uhomes.com.

## License

MIT
