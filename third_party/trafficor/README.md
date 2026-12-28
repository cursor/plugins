# Trafficor

Cursor plugin that connects agents to [Trafficor](https://trafficor.net) through Trafficor's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Trafficor Approval Guide gives read-only access to Trafficor's State Approvals database of US state DOT-approved traffic control equipment. All five tools are read-only.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Trafficor**.
3. Click **Install**, then complete the Trafficor sign-in prompt.

Or run `/add-plugin trafficor` in chat.

## MCP

```json
{
  "mcpServers": {
    "trafficor": {
      "type": "http",
      "url": "https://trafficor.net/state-approvals/mcp"
    }
  }
}
```

Auth is OAuth through Trafficor sign-in, so there is no API key to configure. Each person signs in with their own Trafficor account.

## What agents can do

| Category | Tools |
| --- | --- |
| Products | `search_approved_products`, `get_product_details` |
| States and approvals | `list_states_and_categories`, `get_state_approvals`, `check_multi_state_compliance` |

## Docs

- Website: https://trafficor.net
- Server URL: https://trafficor.net/state-approvals/mcp

Logo is the Trafficor logo from the vendor's plugin submission.

## License

MIT
