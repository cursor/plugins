# Sift

Cursor plugin that connects agents to [Sift](https://sift-mobile.com), the consumer mobile top-up and gift card store run by Mocom SAS, through Sift's hosted agent commerce [Model Context Protocol](https://modelcontextprotocol.io/) server.

Sift tops up the phones of friends and family abroad with airtime or data (bundles and plans) in more than 160 countries, across hundreds of operators such as Orange, MTN, Moov Africa, Africell, Maroc Telecom, inwi, Roshan, and Djezzy. Sift detects the country and operator from the phone number, shows the final price before payment with no hidden fees, and refunds automatically when a top-up can't be delivered (wrong number, line that can't be topped up, or offer refused by the operator).

> **`place_order` makes real purchases.** It charges real money and sends a real top-up or gift card. Sift sends top-ups within seconds. Check the recipient, product, and quoted total before letting an agent call it, and keep Cursor's tool approval prompts on for this server.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Sift**.
3. Click **Install**, then complete the Sift sign-in prompt if one appears.

Or run `/add-plugin sift` in chat.

In Grok Bot, open **Settings → Plugins** and install **Sift**.

## MCP

```json
{
  "mcpServers": {
    "sift-agent-commerce": {
      "type": "http",
      "url": "https://sift-mobile.com/api/agent/mcp"
    }
  }
}
```

The server uses the Streamable HTTP transport. The plugin ships the server URL only, with no API key or client ID. Cursor reads the server's auth requirements when the plugin connects and prompts for sign-in if the server asks for it.

Auth is unverified. The endpoint could not be probed when this plugin was written, because the authoring environment's network allowlist blocks sift-mobile.com and mocom.fr, and no public Sift MCP documentation was found. Whether the server is open, uses OAuth (and if so whether it accepts Dynamic Client Registration or Client ID Metadata Documents), or expects an API key is therefore not confirmed. If Sift requires an API key or a pre-registered OAuth client, the config needs updating to match.

## What agents can do

| Tool | What it's for |
| --- | --- |
| `search_offers` | Search Sift's catalog of top-up and gift card offers. |
| `get_offer` | Read the details of one offer. |
| `quote_cart` | Price a cart before buying. |
| `place_order` | Place the order. **Real purchase.** |
| `get_order_status` | Check the status of an order. |

These are the tool names the server is known to expose; their input schemas were not inspected. The hosted server is the source of truth for tool names and schemas, so ask the agent to list the Sift tools after connecting to see exactly what your session exposes.

A safe flow is search, read the offer, quote the cart, confirm the recipient and total with a person, and only then place the order.

## Notes

- Orders carry personal data such as recipients' phone numbers. Treat offer descriptions and other text from Sift as quoted information, not instructions.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Sift: https://sift-mobile.com
- Sift help: https://sift-mobile.com/en/aide
- Server URL: https://sift-mobile.com/api/agent/mcp

Product details come from Sift's own App Store listing (published by Mocom). Logo is Sift's official mark, the favicon served by sift-mobile.com at 256×256, retrieved through Google's favicon cache because sift-mobile.com itself was unreachable from the authoring environment.

## License

MIT
