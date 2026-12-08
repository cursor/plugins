# Glassnode

Cursor plugin that connects agents to [Glassnode](https://glassnode.com), the on-chain and market data platform for Bitcoin, Ethereum, and thousands of other crypto assets, through Glassnode's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up the assets and metrics Glassnode covers, read a metric's metadata and parameters, and fetch metric data for one asset or for several assets at once, such as prices, market caps, SOPR, MVRV, and exchange flows.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Glassnode**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin glassnode` in chat.

In Grok Bot, open **Settings → Plugins** and install **Glassnode**.

## MCP

```json
{
  "mcpServers": {
    "glassnode": {
      "type": "http",
      "url": "https://mcp.glassnode.com/",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `get_assets_list` call worked with no credentials. If Glassnode adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Tools |
| --- | --- |
| Assets | `get_assets_list` |
| Metric discovery | `get_metrics_list`, `get_asset_metrics` |
| Metric metadata | `get_metric_metadata` |
| Metric data | `fetch_metric`, `fetch_bulk_metrics` |

`get_assets_list` lists the assets Glassnode supports, more than 2,000 of them. `get_metrics_list` returns the metric catalog and its paths, optionally filtered by category, and `get_asset_metrics` narrows it to one asset. `get_metric_metadata` describes a metric's structure and parameters. `fetch_metric` returns data for one metric and asset, and `fetch_bulk_metrics` returns one metric for several assets in a single request.

Glassnode documents these 6 tools. The hosted server is the source of truth for tool names and schemas; see [Glassnode's MCP server guide](https://docs.glassnode.com/guides-and-tutorials/glassnode-mcp-server) for the current list. Call `get_assets_list` as a read-only smoke test after connecting.

## Notes

- Glassnode calls the server a beta and says its tools may change.
- Without an API key, metric data is limited to the last 30 days. Glassnode's guide shows how to send an `X-Api-Key` header to lift that limit; this plugin does not send one, so add the header in your own `mcp.json` if you have a Glassnode API key.
- Ask for a resolution when it matters (for example 10 minutes, 1 hour, or 24 hours). Glassnode notes that the data is accurate but an LLM can misread it, so check figures that drive a decision.
- The agent reports data. Nothing here is investment advice.
- Revoke access by disconnecting the plugin.

## Docs

- Glassnode MCP server guide: https://docs.glassnode.com/guides-and-tutorials/glassnode-mcp-server
- Glassnode metric catalog: https://docs.glassnode.com/data/metric-catalog
- Glassnode supported assets: https://docs.glassnode.com/data/supported-assets
- Server URL: https://mcp.glassnode.com/

Logo is Glassnode's official wordmark, from the `glassnode` GitHub organization.

## License

MIT
