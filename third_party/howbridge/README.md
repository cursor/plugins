# HowBridge

Cursor plugin that connects agents to [HowBridge](https://0523.tw/developers) through HowBridge's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

HowBridge (好運器, 0523.tw) ships consolidated parcels from our Shenzhen warehouse in mainland China to Taiwan. This plugin gives Grok read-only access to our public tools: China-to-Taiwan shipping fee estimates (sea express and air), Taiwan import tax estimates, Taiwan CCC tariff code lookup with import rules, product-to-tariff-code suggestions, Taiwan simplified customs declaration rules, and HCT oversize fees for the Taiwan last mile. No sign-in, no personal data. Results are estimates; final amounts follow Taiwan Customs and the weighed parcel.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **HowBridge** and click Install.

Or run `/add-plugin howbridge`.

## MCP

```json
{
  "mcpServers": {
    "howbridge": {
      "type": "http",
      "url": "https://0523.tw/mcp/public"
    }
  }
}
```

HowBridge's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| About | Read the HowBridge service overview and the full China to Taiwan shipping workflow. | `lucky_about`, `lucky_workflow` |
| Estimates | Estimate shipping fees, Taiwan import taxes and HCT oversize fees. | `lucky_freight_quote`, `lucky_import_tax_estimate`, `lucky_hct_oversize_fee` |
| Customs | Look up Taiwan CCC tariff codes, get tariff code suggestions for a product, and read the simplified declaration rules. | `lucky_ccc_tariff_lookup`, `lucky_ccc_predict`, `lucky_simple_declaration` |

## Docs

- Website: https://0523.tw/developers
- Server URL: https://0523.tw/mcp/public

Logo is the HowBridge logo from the vendor's plugin submission.

## License

MIT
