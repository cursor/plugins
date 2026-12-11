# Salsmart

Cursor plugin that connects agents to [Salsmart](https://salsmart.com) through Salsmart's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search Israeli supermarket prices by Hebrew or English name, manufacturer or exact barcode. Compare ILS offers with chain, branch, city when known, source links and timestamps. Check data freshness and coverage of selected branches. Prices do not confirm live stock or the lowest nationwide price. Free and read-only; no sign-in, API key, purchases or transfers. Docs: https://salsmart.com/connect | Privacy: https://salsmart.com/privacy

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Salsmart**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin salsmart` in chat.

## MCP

```json
{
  "mcpServers": {
    "salsmart": {
      "type": "http",
      "url": "https://salsmart.com/mcp"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. Salsmart's server answers without sign-in, so there is nothing to configure. If Salsmart adds sign-in later, Cursor prompts for it when the plugin connects.

## What agents can do

| Category | Tools |
| --- | --- |
| Price search | `search_products` |
| Coverage and freshness | `get_data_status` |

## Docs

- Website: https://salsmart.com
- Server URL: https://salsmart.com/mcp

Logo is the Salsmart logo from the vendor's plugin submission.

## License

MIT
