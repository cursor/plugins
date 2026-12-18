# Section Store

Cursor plugin that connects agents to [Section Store](https://section.store) through Section Store's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build Shopify bundles and cart drawers in Section Store from chat. It creates quantity breaks, BOGO, mix and match, free gift and upsell bundles on your real products. It sets up the cart drawer with a free shipping bar, rewards, upsells and trust badges. It shows a picture before anything goes live, asks before changing a live bundle or cart, and can undo its own changes for 30 days. It reaches only the store you approve in your Shopify admin and never reads customer or order data.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Section Store**.
3. Click **Install**, then complete the Section Store sign-in prompt.

Or run `/add-plugin section-store` in chat.

## MCP

```json
{
  "mcpServers": {
    "section-store": {
      "type": "http",
      "url": "https://mcp.section.store/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Section Store sign-in at `mcp.section.store`. Section Store supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Section Store account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `get_bundle_benchmarks`, `get_cart_benchmarks`, `check_storefront`, `list_bundle_templates`, `show_bundle_templates`, `get_store`, `search_docs`, `list_bundles`, `get_bundle`, `search_products`, `create_bundle`, `update_bundle`, `set_bundle_status`, `duplicate_bundle`, `delete_bundle`, `render_bundle_preview`, `show_bundle`, `list_carts`, `get_cart`, `create_cart`, `update_cart`, `set_cart_status`, `duplicate_cart`, `delete_cart`, `render_cart_preview`, `list_ab_tests`, `get_ab_test`, `create_ab_test`, `update_ab_test`, `start_ab_test`, `end_ab_test`, `delete_ab_test`, `list_changes`, `undo_change`, `search_sections`, `get_section`, `get_store_content`, `get_store_style`, `get_products`, `list_themes`, `render_section_preview`, `install_section`, `check_section`, `update_section`, `add_section_to_product`, `upload_photo`, `list_files` |

## Docs

- Website: https://section.store
- Server URL: https://mcp.section.store/mcp

Logo is the Section Store logo from the vendor's plugin submission.

## License

MIT
