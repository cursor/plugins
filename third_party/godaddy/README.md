# GoDaddy

Cursor plugin that connects agents to [GoDaddy](https://www.godaddy.com) through GoDaddy's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find available domains, check expiration dates, compare GoDaddy products, set up Business Email, and manage your store.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **GoDaddy**.
3. Click **Install**.

Or run `/add-plugin godaddy` in chat.

## MCP

```json
{
  "mcpServers": {
    "godaddy": {
      "type": "http",
      "url": "https://mcp.godaddy.com"
    }
  }
}
```

Cursor prompts you to sign in to GoDaddy when it connects. Review the permissions before granting access. Domain discovery and catalog searches use public data. Account access and changes require authorization.

To check the connection, ask “Is `brightleaf.com` available?” Cursor should call `check_domain_availability`.

## What agents can do

| Category | Capabilities |
| --- | --- |
| [Domain search](https://developer.godaddy.com/en/docs/api-users/mcp/tools/domains) | Suggest names, check availability, compare first-year and renewal prices, and get registration links. |
| [Your domains](https://developer.godaddy.com/en/docs/api-users/mcp/tools/domains#list_domains) | List domains you own and check expiration dates, auto-renewal settings, and nameservers. |
| [GoDaddy product catalog](https://developer.godaddy.com/en/docs/api-users/mcp/tools/shopping/catalog) | Compare products, prices, terms, and availability for services such as hosting and email. |
| [Business Email](https://developer.godaddy.com/en/docs/api-users/mcp/tools/email) | List mailboxes, check eligibility, create a mailbox, and track setup progress. |
| [Stores and orders](https://developer.godaddy.com/en/docs/api-users/mcp/tools/store-management) | Find stores and customer orders, view sales channels, and enable store apps. |
| [Store products](https://developer.godaddy.com/en/docs/api-users/mcp/tools/store-management#products-and-media) | Manage products, media, variants, prices, and collections. |
| [Inventory](https://developer.godaddy.com/en/docs/api-users/mcp/tools/store-management#locations-and-inventory) | Add locations, check stock levels, receive inventory, and reserve or release stock. |

Shopping tools vary by client. Check which tools Cursor offers before starting a purchase.

- [Guest cart](https://developer.godaddy.com/en/docs/api-users/mcp/tools/shopping/carts) lets you build a cart and continue to GoDaddy.com to pay.
- [Customer checkout](https://developer.godaddy.com/en/docs/api-users/mcp/tools/shopping/checkout) lets you review totals, place an order after confirmation, and retrieve receipts.

## Notes

- Keep tool confirmations enabled. Explicitly approve purchases, mailbox creation, and store changes.
- Review the final price and payment method before confirming checkout. Completing checkout charges the selected payment method.

## Docs

- GoDaddy MCP server: https://developer.godaddy.com/en/docs/api-users/mcp
- Server URL: https://mcp.godaddy.com

Logo is GoDaddy's official mark, from the `godaddy` GitHub organization.

## License

MIT
