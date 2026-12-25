# Auction Scout

Cursor plugin that connects agents to [Auction Scout](https://auctionscout.app) through Auction Scout's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Foreclosure auction analysis. Search live sheriff-sale and foreclosure auctions across Ohio, Florida, and Pennsylvania on an interactive map, see what past auctions sold for, pull AI sale-price predictions, and run fix-and-flip, BRRRR, long-term and short-term rental numbers. Manage your wishlist, saved searches and auction reminders.

Predictions and deal figures are estimates for general information, not financial, investment, legal or tax advice. Check them yourself before you bid. Requires an active AuctionScout account.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Auction Scout**.
3. Click **Install**, then complete the Auction Scout sign-in prompt.

Or run `/add-plugin auction-scout` in chat.

## MCP

```json
{
  "mcpServers": {
    "auction-scout": {
      "type": "http",
      "url": "https://portal-api.auctionscout.app/mcp"
    }
  }
}
```

Auction Scout supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Auction Scout account.

## What agents can do

| Category | Tools |
| --- | --- |
| Auction Search & Details | `search_auctions`, `screen_auctions`, `get_auction`, `find_nearby_sales`, `get_neighborhood` |
| Analysis & Predictions | `analyze_auction`, `get_predictions` |
| Wishlist & Bids | `list_wishlist`, `add_to_wishlist`, `remove_from_wishlist`, `set_max_bid` |
| Projects | `list_projects`, `get_project`, `add_to_project` |
| Saved Searches | `list_saved_searches`, `create_saved_search` |
| Reminders | `list_reminders`, `create_reminder`, `delete_reminder` |
| Account | `get_my_profile` |

## Docs

- Website: https://auctionscout.app
- Server URL: https://portal-api.auctionscout.app/mcp

Logo is the Auction Scout logo from the vendor's plugin submission.

## License

MIT
