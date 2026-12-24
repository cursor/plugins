# DenkBot

Cursor plugin that connects agents to [DenkBot](https://www.denkbot.nl) through DenkBot's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Gratis AI-, catalogus-, CRM- en koppelings-calculators voor het Nederlandse MKB. 6 read-only tools voor direct inzicht in uren- en eurobesparing, zonder account of dataverzameling.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **DenkBot**.
3. Click **Install**.

Or run `/add-plugin denkbot` in chat.

## MCP

```json
{
  "mcpServers": {
    "denkbot": {
      "type": "http",
      "url": "https://mcp.denkbot.nl/mcp"
    }
  }
}
```

DenkBot is a public read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `ai_kansen_scan` | Berekent op basis van 5 korte bedrijfsgegevens de top 3 AI- en automatiseringskansen voor een Nederlands MKB-bedrijf, inclusief geschatte uren- en eurobesparing per jaar en indicatieve terugverdientijd. |
| `catalogus_scan` | Rekent voor groothandels, importeurs en webshops door hoeveel uur en geld handmatig verwerken van leveranciers-PDF's, Excel-prijslijsten en productdata kost. |
| `slapende_omzet_calculator` | Berekent op basis van het aantal oude leads, vervallen offertes en gemiddelde orderwaarde hoeveel realistische omzet er nog in een bestaand B2B-CRM ligt, met conservatief (2%), realistisch (4%) en ambitieus (7%) scenario. |
| `mkb_koppelings_scan` | Analyseert handmatig overkloppen tussen Nederlandse MKB-pakketten (zoals Exact Online, AFAS, Moneybird, HubSpot, Pipedrive, Shopify, WooCommerce, Excel) en adviseert tussen native koppeling, n8n/Make of lichtgewicht maatwerk. |
| `nocode_vs_maatwerk_calculator` | Vergelijkt de maandelijkse en 24-maands TCO van Zapier, Make en self-hosted n8n met lichtgewicht maatwerk op basis van taakvolume, aantal workflows en complexiteit, inclusief break-evenpunt in maanden. |
| `denkbot_kennismaking` | Maakt een compacte, anonieme intake-samenvatting van een eerdere scan en geeft een directe, vrijblijvende UTM-link naar https://www.denkbot.nl/gesprek om een korte kennismaking met DenkBot te plannen. |

## Docs

- Website: https://www.denkbot.nl
- Server URL: https://mcp.denkbot.nl/mcp

Logo is the DenkBot logo from the vendor's plugin submission.

## License

MIT
