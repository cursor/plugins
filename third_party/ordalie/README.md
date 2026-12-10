# Ordalie

Cursor plugin that connects agents to [Ordalie](https://folio.ordalie.com) through Ordalie's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Free global legal-entity, person, IP and real-estate KYC/KYB intelligence across 28 national company registries (24 instant-search + 4 on-demand) and global GLEIF LEI (200+ countries), 8 global sanctions and cross-debarment lists (including World Bank & Canada SEMA), EU ESMA financial licenses and sanctions, US SEC EDGAR/Form D/FDA recalls, EU TED & FR BOAMP procurement, official PEPs and ICIJ Offshore Leaks.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Ordalie**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin ordalie` in chat.

## MCP

```json
{
  "mcpServers": {
    "ordalie": {
      "type": "http",
      "url": "https://folio.ordalie.com/mcp"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. The server answers without sign-in; when this plugin was added, a read-only `search_entities` call worked with no credentials. If Ordalie adds sign-in later, Cursor prompts for it when the plugin connects.

## What agents can do

| Category | Tools |
| --- | --- |
| Entities and people | `search_entities`, `get_entity`, `get_entity_graph` |
| Compliance | `screen_sanctions` |
| French sector and real estate data | `get_sector_benchmarks`, `get_commune_real_estate` |

## Docs

- Website: https://folio.ordalie.com
- Server URL: https://folio.ordalie.com/mcp

Logo is the Ordalie logo from the vendor's plugin submission.

## License

MIT
