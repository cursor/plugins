# DepthCarve

Cursor plugin that connects agents to [DepthCarve](https://depthcarve.com) through DepthCarve's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

True 16-bit CNC router and fiber/CO2 laser relief depth-map generator, LightBurn machine preset lookup, and scrap-waste ROI estimator over Streamable HTTP MCP with OAuth 2.1.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **DepthCarve**.
3. Click **Install**, then complete the DepthCarve sign-in prompt.

Or run `/add-plugin depthcarve` in chat.

## MCP

```json
{
  "mcpServers": {
    "depthcarve": {
      "type": "http",
      "url": "https://depthcarve.com/api/mcp"
    }
  }
}
```

DepthCarve supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own DepthCarve account. The server also exposes public read-only tools that need no sign-in.

## What agents can do

| Tool | Description |
| --- | --- |
| `estimate_cnc_scrap_roi` | Calculate monthly and annual physical blank and machine-rework waste caused by 8-bit depth-map banding and stair-stepping. Public, uses 0 credits. |
| `get_machine_depth_preset` | Get true 16-bit grayscale and watertight STL depth-map tolerances, recommended pass counts, and stepover or line interval. Public, uses 0 credits. |
| `plan_batch_relief_quote` | Calculate the credit budget for a CNC or laser relief batch and compare the never-expiring Pay-Once Shop Packs. Public, uses 0 credits. |
| `get_account_balance` | Get the live DepthCarve credit balance from the ledger. Requires sign-in. |
| `list_recent_jobs` | List the workshop's recent 16-bit relief production jobs and saved machine and relief parameters. Requires sign-in. |
| `generate_depth_map` | Convert a public HTTPS image URL or `data:image/*` URI into a CNC or laser relief depth map. Requires sign-in. |

## Docs

- Website: https://depthcarve.com
- Server URL: https://depthcarve.com/api/mcp

Logo is the DepthCarve logo from the vendor's plugin submission.

## License

MIT
