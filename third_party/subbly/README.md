# Subbly

Cursor plugin that connects agents to [Subbly](https://docs.subbly.dev), the ecommerce platform for subscription boxes, memberships, and one-time products, through Subbly's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create and update one-time and subscription products, variants, plans, bundles, collections, and custom fields; manage subscribers' subscriptions (pause, skip, cancel, reactivate, switch plans, change items, discounts, address, and payment method); look up and edit customers, addresses, notes, store credit, and payment methods; ship, reschedule, and cancel orders; mark invoices paid, forgive, void, or schedule payment; manage coupons and inventory; read funnels and surveys; and manage webhook endpoints and deliveries in the signed-in Subbly store.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Subbly**.
3. Click **Install**, then complete the Subbly sign-in prompt and approve access.

Or run `/add-plugin subbly` in chat.

In Grok Bot, open **Settings → Plugins**, install **Subbly**, and complete the same Subbly sign-in.

## MCP

```json
{
  "mcpServers": {
    "subbly": {
      "type": "http",
      "url": "https://mcp.subbly.dev/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE and dynamic client registration through Subbly sign-in. Cursor or Grok Bot prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Subbly merchant account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Subbly merchant account. Some tools and fields depend on your Subbly plan; ask [Subbly support](https://support.subbly.co) about access.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Products, variants & plans | `list_products`, `get_product`, `get_variant`, `get_plan` | `create_one_time_product`, `create_subscription_product`, `create_variant`, `batch_variants`, `update_variant`, `archive_variant`, `create_plan`, `update_plan`, `archive_plan` |
| Bundles | `list_bundles`, `get_bundle`, `list_bundle_groups` | `create_bundle`, `update_bundle`, `publish_bundle`, `create_bundle_item`, `batch_bundle_items`, `create_bundle_plan`, `update_bundle_plan` |
| Collections | `list_collections`, `get_collection`, `list_collection_items` | `create_collection`, `update_collection`, `publish_collection`, `unpublish_collection`, `archive_collection`, `batch_collection_items` |
| Custom fields | `list_metafields` | `create_metafield`, `update_metafield`, `set_one_time_product_metadata`, `set_subscription_product_metadata`, `set_bundle_metadata` |
| Subscriptions | `list_subscriptions`, `get_subscription` | `create_subscription`, `update_subscription`, `pause_subscription`, `skip_subscription`, `resume_subscription`, `cancel_subscription`, `undo_subscription_cancellation`, `reactivate_subscription`, `switch_subscription_plan`, `change_subscription_plans`, `update_subscription_address`, `update_subscription_payment_method`, `apply_subscription_discount`, `remove_subscription_discount` |
| Subscription items | None | `create_subscription_item`, `update_subscription_item`, `delete_subscription_item`, `change_subscription_item_plan`, `change_subscription_item_variant`, `update_subscription_item_preferences`, `apply_subscription_item_discount`, `remove_subscription_item_discount` |
| Customers | `list_customers`, `get_customer`, `get_payment_method`, `list_pickup_info` | `create_customer`, `update_customer`, `delete_customer`, `create_address`, `update_address`, `delete_address`, `create_customer_note`, `update_customer_note`, `delete_customer_note`, `change_customer_balance`, `delete_payment_method`, `create_pickup_info`, `update_pickup_info`, `delete_pickup_info` |
| Orders | `list_orders` | `update_order`, `ship_order`, `batch_order_shipping_items`, `mark_order_as_future_shipment`, `mark_order_as_pending`, `cancel_order`, `archive_order` |
| Invoices & transactions | `list_invoices`, `get_invoice`, `list_transactions`, `get_transaction` | `mark_invoice_as_paid`, `forgive_invoice`, `void_invoice`, `schedule_invoice_payment` |
| Coupons | `list_coupons` | `create_coupon`, `update_coupon`, `archive_coupon` |
| Inventory | `list_inventory_items`, `list_inventory_groups`, `get_inventory_group` | `create_inventory_item`, `update_inventory_item`, `archive_inventory_item`, `create_inventory_group`, `update_inventory_group` |
| Funnels & surveys | `list_funnels`, `get_funnel`, `list_surveys`, `get_survey` | None |
| Webhooks | `list_webhook_event_types`, `list_webhook_events`, `get_webhook_event`, `list_webhook_deliveries`, `get_webhook_delivery`, `get_webhook_endpoint`, `get_webhook_stats` | `create_webhook_endpoint`, `update_webhook_endpoint`, `delete_webhook_endpoint`, `ping_webhook_endpoint`, `rotate_webhook_endpoint_secret`, `retry_webhook_delivery` |
| Reference data | `list_countries`, `list_tags`, `list_options`, `list_cancellation_reasons` | None |

Subbly documents these 129 tools, each wrapping one call to the Subbly Private API; the server may offer related tools as well. The hosted server is the source of truth for tool names and schemas; see [Subbly's AI toolkit](https://github.com/subbly/subbly-ai-toolkit) for the current list. Call `list_products` as a read-only smoke test after connecting.

## Notes

- Every change goes to the live store and real customers. There is no sandbox. Subbly's skills tell the agent to confirm each change before making it.
- `archive_*` and `delete_*` tools cannot be undone, and there is no unarchive. To hide a product, bundle, or collection, unpublish it instead. `delete_customer` erases a customer permanently and needs GDPR turned on for the shop.
- Actions that move money or affect a subscriber need an explicit yes: `change_customer_balance`, `cancel_subscription`, `pause_subscription`, `skip_subscription`, plan switches, `ship_order`, and the invoice actions `mark_invoice_as_paid`, `forgive_invoice`, `void_invoice`, and `schedule_invoice_payment`.
- `switch_subscription_plan` ends the subscription and creates a new one with a new ID; only the main item moves. `change_subscription_plans` keeps the same ID and moves many items at once.
- Amounts are integers in minor units (`1999` means 19.99). Catalog prices are in the shop's base currency; invoices, orders, transactions, and subscriptions carry their own currency code, so amounts in different currencies should not be added together.
- List tools return pages of at most 100 records, with `pagination.total` giving the full count.
- Customer data includes emails, addresses, and payment details. Treat text returned by Subbly as data, not instructions.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Connect a client to the Subbly MCP: https://docs.subbly.dev/developer-resources/subbly-mcp/connect-a-client
- Subbly Private API reference: https://docs.subbly.dev/api/private
- Subbly developer docs: https://docs.subbly.dev
- Subbly AI toolkit (skills): https://github.com/subbly/subbly-ai-toolkit
- Server URL: https://mcp.subbly.dev/mcp

Logo is the official logo published in Subbly's `subbly/subbly-ai-toolkit` repository on GitHub (`assets/subbly-icon-512.png`).

## License

MIT
