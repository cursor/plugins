# Deliverect

Cursor plugin that connects agents to [Deliverect](https://help.deliverect.com/), which connects restaurants and retailers to the delivery apps, web shops, and kiosks their customers order from, through Deliverect's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up orders and their status; read billing and product sales reports; check stores and their opening hours; read menus, the product catalog, menu schedules, and special hours; and check operational health such as paused channels, failed orders, failed menu pushes, snoozed products, and ratings and reviews, across every location and ordering channel the signed-in Deliverect user can see.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Deliverect**.
3. Click **Install**, then complete the Deliverect sign-in prompt and approve access.

Or run `/add-plugin deliverect` in chat.

In Grok Bot, open **Settings → Plugins**, install **Deliverect**, and complete the same Deliverect sign-in.

## MCP

```json
{
  "mcpServers": {
    "deliverect": {
      "type": "http",
      "url": "https://mcp.deliverect.com/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through Deliverect sign-in. The server supports dynamic client registration and client ID metadata documents, so there is no API key or client ID to configure. Cursor or Grok Bot prompts for sign-in when the plugin connects, and each user signs in with their own Deliverect account. The first time, Deliverect asks you to accept the connector's terms.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Orders | Look up orders and their status |
| Reports | Billing reports and product sales reports |
| Stores | Stores and their opening hours |
| Menus & catalog | Menus and the product catalog |
| Schedules | Menu schedules and special hours, such as holiday hours |
| Operational health | Paused channels, failed orders, failed menu pushes, and snoozed products |
| Ratings & reviews | Ratings and reviews |

Deliverect describes the server by capability rather than by tool name. The hosted server is the source of truth for tool names and schemas; see [Deliverect's MCP server guide](https://github.com/Deliverect/mcp-server-guide) for the current list.

## Notes

- Every tool is read-only. Nothing can change menus, prices, orders, or opening hours.
- You see only what your Deliverect user can see in the Deliverect portal.
- Customer and courier details are never returned.
- Data is live, so sales and order figures can change between calls. Say which locations, channels, and dates a figure covers.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Deliverect MCP server guide: https://github.com/Deliverect/mcp-server-guide
- Deliverect for Cursor: https://github.com/Deliverect/cursor-plugin
- Deliverect MCP connector privacy policy: https://deliverect.com/en/deliverect-mcp-connector-privacy-policy
- Deliverect help center: https://help.deliverect.com/
- Server URL: https://mcp.deliverect.com/mcp

Logo is the official logo published in Deliverect's `Deliverect/cursor-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
