# Pink Dolphin Cards

Cursor plugin that connects agents to [Pink Dolphin Cards](https://www.pinkdolphincards.com) through Pink Dolphin Cards' hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Manage your trading card inventory, sales, grading orders, expenses, and Schedule C tax summaries with natural language. Add cards, mark sales, track grading submissions, and pull live portfolio stats right from chat.

## Install

Open Cursor Settings -> Plugins, search for **Pink Dolphin Cards**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin pink-dolphin-cards
```

## MCP

```json
{
  "mcpServers": {
    "pink-dolphin-cards": {
      "type": "http",
      "url": "https://www.pinkdolphincards.com/mcp"
    }
  }
}
```

Pink Dolphin Cards requires OAuth sign-in with a Pink Dolphin Cards account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_inventory` | Search the card collection, including unsold cards. |
| `get_card` | Get one card with its grading order and photo links. |
| `list_grading_orders` | List grading orders, including those still out for grading. |
| `list_expenses` | List expenses, with optional category and date filters. |
| `list_pipeline` | List pipeline targets and their events. |
| `add_inventory_cards` | Add 1 to 50 unsold cards with their purchase date and cost. |
| `edit_inventory_cards` | Edit inventory fields on selected cards, such as asking price and for-sale status. |
| `create_card_photo_upload` | Reserve a signed upload URL for one card photo. |
| `attach_card_photo` | Attach a photo to a card from an upload or an HTTPS URL. |
| `mark_cards_sold` | Mark selected cards as sold. |
| `create_grading_order` | Create a grading order and optionally link up to 50 cards. |
| `attach_cards_to_grading_order` | Link selected cards to a grading order. |
| `manage_expenses` | Create, update, or delete one expense. |
| `manage_pipeline` | Create, update, or delete one pipeline target or event. |
| `export_csv` | Export one dataset as CSV, up to 5,000 rows and 2 MB. |
| `get_portfolio_summary` | Get sold and unsold counts, unsold cost, market value where available, and grading in progress. |
| `get_tax_summary` | Get Tax Center income figures for one calendar year, with a disclaimer that they are not tax advice. |
| `list_listing_templates` | List listing title and description templates and the placeholders they support. |
| `manage_listing_templates` | Create, update, or delete one listing template. |
| `list_buying_goals` | List buying goals with live progress and pace from inventory purchases. |
| `manage_buying_goals` | Create, update, or archive one buying goal. |
| `manage_grading_orders` | Update a grading order, complete it with a return date and card grades, or delete it. |
| `edit_sale` | Edit sale details on a sold card, except for read-only sales imported from eBay. |
| `get_showcase_settings` | Get the For Sale showcase handle, title, bio, contact links, and publish status. |
| `update_showcase_settings` | Update the showcase handle, title, bio, or contact links. |
| `get_reporting_breakdowns` | Get sales profit and ROI by sport and platform, plus grading gem rate and grading ROI. |

## Docs

- Website: https://www.pinkdolphincards.com
- MCP server: https://www.pinkdolphincards.com/mcp

Logo is the Pink Dolphin Cards logo provided by Pink Dolphin Cards.

## License

MIT
