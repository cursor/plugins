# BigCommerce

Cursor plugin that connects agents to [BigCommerce](https://www.bigcommerce.com/) through BigCommerce's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run your BigCommerce stores with a conversation. You can ask "Do we have this in stock?" or "Can you update this product description?" and get right to work. Connect your store to find and update products, check inventory, and look up orders and customer details. Whether you're refreshing your catalog before a sale or answering a customer's question about an order, you can take care of it.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **BigCommerce**.
3. Click **Install**, then complete the sign-in prompt.

Or run `/add-plugin bigcommerce` in chat.

## MCP

```json
{
  "mcpServers": {
    "bigcommerce": {
      "type": "http",
      "url": "https://api.bigcommerce.com/mcp"
    }
  }
}
```

BigCommerce supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own BigCommerce store account. Store owners must enable Store Management MCP and assign scopes to the user in the BigCommerce control panel.

## What agents can do

| Category | Tools |
| --- | --- |
| Products | `get_product`, `search_products`, `create_product`, `assign_product_categories`, `update_product_content`, `set_product_custom_fields`, `update_catalog_prices`, `update_price_list_records` |
| Inventory | `get_inventory_levels`, `set_inventory_levels` |
| Orders | `get_orders`, `get_refund_quote`, `create_refund` |
| Promotions | `get_promotions`, `create_promotion` |
| Store | `get_store_info` |

## Docs

- Website: https://www.bigcommerce.com/
- Server URL: https://api.bigcommerce.com/mcp

Logo is the BigCommerce logo from the vendor's plugin submission.

## License

MIT
