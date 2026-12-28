# EasyRegistry

Cursor plugin that connects agents to [EasyRegistry](https://www.easyregistry.com.au/ai) through EasyRegistry's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find public gift registries and gift ideas, or sign in to manage your own registry: add, edit and remove gifts, change its settings and see contributions and totals. Five tools work without an account. Owner tools use OAuth sign-in. No tool buys gifts or moves money.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **EasyRegistry**.
3. Click **Install**, then complete the EasyRegistry sign-in prompt to use the owner tools.

Or run `/add-plugin easyregistry` in chat.

## MCP

```json
{
  "mcpServers": {
    "easyregistry": {
      "type": "http",
      "url": "https://mcp.easyregistry.com/mcp"
    }
  }
}
```

EasyRegistry supports OAuth with dynamic client registration, so there is no client ID or API key to configure. The public read-only discovery tools work without an account. For the owner tools, each person signs in with their own EasyRegistry account.

## What agents can do

| Tool | Description |
| --- | --- |
| `view_gifts` | Browse the available gifts on a public registry: name, description, price, category and link. |
| `update_my_registry` | Update your registry settings. Only updates fields that are provided. Excludes bank details, payment config, and custom CSS for safety. |
| `get_my_registry_gifts` | View gifts for a registry you own. Returns gift details including contributions. |
| `add_gifts_bulk` | Add up to 20 gifts to your registry in one call. Each item is exactly one of: an IdeaId returned by search_gift_ideas, a product Url to read the details from, or a Name with an optional Total and GiftType. |
| `remove_gift` | Remove a gift from your registry (soft delete). |
| `get_my_registries` | List registries owned by the authenticated user. |
| `send_thank_you` | Send a thank-you email you wrote to the person behind one contribution (a contribution.received update from get_updates). Only works on a registry whose owner turned on thank-you emails on the website Purchases page. |
| `get_my_registry_stats` | Get aggregate statistics for a registry you own: gift count, purchase count, total contributions, and currency breakdown. |
| `search_gift_ideas` | Find gift ideas to put on a registry: things people commonly ask for at a wedding, for a baby, or for another event, filtered by free text, country and price band. Returns up to 50 ideas. |
| `get_my_registry_purchases` | View contributions/purchases for a registry you own: contributor display name, amount, currency, payment type and date. Contributor email addresses and the private messages they wrote are not included. |
| `add_gift_by_url` | Add a gift to your registry by scraping a product URL. Extracts name, description, price, and image automatically. |
| `view_registry` | Get public details of one registry by its slug or ID (title, couple names, event date, venue and description). |
| `update_gift` | Update an existing gift. Only updates fields that are provided. |
| `add_gift` | Manually add a gift to your registry with specified details. |
| `open_my_registry` | Show the signed-in owner's registry home in an interactive app: an overview, a setup checklist and recent contributions to thank. Read-only. With several registries and no registryId, the owner picks one. |
| `get_updates` | What changed on a registry you own since you last checked, oldest first: gifts bought, contributions received or removed, the registry closing or its event date passing, group card signatures and lifecycle, and RSVPs. |
| `open_gift_browser` | Show a public registry's gifts in an interactive gift browser with pictures, prices and buy or give actions. With no registry it opens an empty browser with a find form. |
| `create_registry` | Create a new unpublished gift registry in your EasyRegistry account after you review and accept a form. Starts with trial Premium access. Guests cannot view its gifts until you publish it on the website. |
| `upload_image` | Upload a JPEG, PNG or WebP image (up to 512 KB) as base64 and get an imageId to pass to add_gift, update_gift, add_gifts_bulk or update_my_registry (cover). |
| `find_registry` | Search public registries by title, couple name, or slug, around a REQUIRED event date. Returns at most 10 open, non-archived registries whose event date falls within one month either side of the supplied date. |

## Docs

- Website: https://www.easyregistry.com.au/ai
- Server URL: https://mcp.easyregistry.com/mcp

Logo is the EasyRegistry logo from the vendor's plugin submission.

## License

MIT
