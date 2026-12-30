# Wunderscan

Cursor plugin that connects agents to [Wunderscan](https://wunderscan.com/) through Wunderscan's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Wunderscan QR Product Designer enables businesses to discover, compare and personalize printed QR code products directly with AI. Create Google review cards, Instagram stickers, WhatsApp contact cards, flyers and table stands for reviews, social media, bookings, menus and more. Explore designs, check current prices and generate personalized product previews.

## Install

Open Cursor Settings -> Plugins, search for **Wunderscan**, and click **Install**. Or run:

```
/add-plugin wunderscan
```

## MCP

```json
{
  "mcpServers": {
    "wunderscan": {
      "type": "http",
      "url": "https://wunderscan.com/mcp"
    }
  }
}
```

Wunderscan is a public MCP server. No sign-in required.

Ordering and payment happen on Wunderscan's site.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_products` | Browse the catalog of printed QR code products with starting prices. |
| `get_product` | Check pack sizes, options, current prices, and availability for one product. |
| `list_channels` | List the platforms and destinations a QR product can open, such as Google reviews or Instagram. |
| `show_products` | See product pictures, formats, and designs for a chosen channel. |
| `create_preview_link` | Create a personalized product preview with a link to review, edit, and order it on Wunderscan. |

## Docs

- Website: https://wunderscan.com/
- MCP server: https://wunderscan.com/mcp

Logo is the Wunderscan logo provided by Wunderscan.

## License

MIT
