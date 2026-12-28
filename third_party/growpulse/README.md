# GrowPulse

Cursor plugin that connects agents to [GrowPulse](https://growpulse.mx) through GrowPulse's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

GrowPulse turns greenhouse climate into agronomic decisions. Connect your GrowPulse account to ask about climate, VPD, irrigation, harvest vs. projections, packing, crop health, phenology and labor, and get answers from your own greenhouse data. Read-only access (OAuth 2.0 with PKCE); each account only sees the greenhouses and modules it can access in GrowPulse.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **GrowPulse** and click Install.
3. Complete the GrowPulse sign-in prompt.

Or run `/add-plugin growpulse`.

## MCP

```json
{
  "mcpServers": {
    "growpulse": {
      "type": "http",
      "url": "https://api.growpulse.mx/grok_mcp.php"
    }
  }
}
```

GrowPulse supports dynamic client registration with OAuth 2.0 and PKCE, so there is no client ID or API key to configure. Each person signs in with their own GrowPulse account and only sees the greenhouses and modules it can access.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Greenhouses | List greenhouses and read goals, operations and production. | `inventario_naves`, `metas`, `query_operacion`, `query_produccion` |
| Climate | Read inside and outside climate, irrigation and time series data. | `query_clima`, `query_clima_exterior`, `query_riego`, `query_time_series` |
| Crop health | Read crop health, phenology and plant balance, and triage grower issues. | `query_sanidad`, `query_fenologia`, `plant_balance`, `grower_triage` |
| Analysis | Search and query records, run GPE analysis and projections. | `buscar_datos`, `consultar_datos`, `analyze_gpe`, `predict` |

## Docs

- Website: https://growpulse.mx
- Server URL: https://api.growpulse.mx/grok_mcp.php

Logo is the GrowPulse logo from the vendor's plugin submission.

## License

MIT
