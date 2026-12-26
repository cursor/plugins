# SMB Listings

Cursor plugin that connects agents to [SMB Listings](https://smblistings.ai) through SMB Listings's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search small businesses for sale, gathered from public marketplaces and broker sites, with asking price, cash flow, multiple and price history. Pull comps and SBA loan data, and save a buy box to get new matches.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **SMB Listings**.
3. Click **Install**, then complete the SMB Listings sign-in prompt.

Or run `/add-plugin smb-listings` in chat.

## MCP

```json
{
  "mcpServers": {
    "smb-listings": {
      "type": "http",
      "url": "https://smblistings.ai/api/mcp"
    }
  }
}
```

SMB Listings supports dynamic client registration (DCR) and CIMD, so there is no client ID or API key to configure. Each person signs in with their own SMB Listings account.

## What agents can do

### Search and Market Data (read-only)

| Tool | Description |
| --- | --- |
| `search_listings` | Search businesses for sale by keywords, industry, type, location, price, cash flow, revenue, and multiple |
| `get_listing` | Get one business by id with all listing sources and price/status history |
| `new_listings` | List businesses newly on the market since a timestamp |
| `listing_changes` | Track price, revenue, cash flow, or status changes since a timestamp |
| `get_comps` | Get median and percentile asking figures for comparable businesses plus SBA loan data and Census counts |
| `get_credits` | View plan, listings used, remaining quota, reset date, and excluded sources |
| `list_sources` | List marketplaces and broker sites indexed |
| `loan_payments` | Calculate acquisition loan and seller-note payments |
| `buy_box_quiz` | Guided questions for setting up a buy box |
| `list_buy_boxes` | List saved buy boxes with criteria and delivery settings |
| `buy_box_matches` | List new matches for a buy box since a timestamp |
| `next_matches` | Fetch next buy-box matches from the queue; supports ack to clear returned matches |
| `draft_loi` | Draft a letter of intent on Buyer and Pro plans |

### Buy Boxes and Account Settings

| Tool | Description |
| --- | --- |
| `save_buy_box` | Create or update a saved search |
| `delete_buy_box` | Delete a saved buy box |
| `ack_matches` | Remove items from the buy-box queue |
| `exclude_sources` | Replace the list of hidden listing sources |
| `send_feedback` | Send feedback to the SMB Listings team |

## Docs

- Website: https://smblistings.ai
- MCP Server URL: https://smblistings.ai/api/mcp

Logo is the SMB Listings logo from the vendor's plugin submission.

## License

MIT
