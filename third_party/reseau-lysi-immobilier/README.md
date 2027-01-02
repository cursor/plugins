# Réseau LYSI Immobilier

Cursor plugin that connects agents to [Réseau LYSI Immobilier](https://www.reseau-lysi-immobilier.com/ma-sortie-pinel.html) through Réseau LYSI Immobilier's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ma sortie Pinel by LYSI helps French property owners prepare the end of a Pinel rental investment: key dates, approximate tax reduction, sourced answers, zones and rent caps, glossary and reference texts. Read-only, free, no account. Answers in French. General information, not tax advice.

## Install

Open Cursor Settings -> Plugins, search for **Réseau LYSI Immobilier**, and click **Install**. Or run:

```
/add-plugin reseau-lysi-immobilier
```

## MCP

```json
{
  "mcpServers": {
    "reseau-lysi-immobilier": {
      "type": "http",
      "url": "https://www.reseau-lysi-immobilier.com/mcp"
    }
  }
}
```

Réseau LYSI Immobilier is a public MCP server. No sign-in required.

## What agents can do

### Dates and figures

| Tool | Description |
| --- | --- |
| `dates_engagement_pinel` | Calculate the start of a Pinel commitment, its 6, 9, and 12 year terms, and the dates for each extension. |
| `economie_impot_pinel` | Estimate the Pinel tax reduction over 6, 9, and 12 years. |
| `zones_et_loyer_pinel` | Explain the Pinel zones and eligibility, or calculate the monthly rent cap for a zone and floor area. |
| `simulation_complete_pinel` | Get a link to the full Ma sortie Pinel simulation on the Réseau LYSI Immobilier website. |

### Rules and references

| Tool | Description |
| --- | --- |
| `questions_sortie_pinel` | Answer rule questions about the end of a Pinel investment, each with its official source. |
| `memorandum_sortie_pinel` | Get an overview of leaving a Pinel investment in seven steps, with a source for each rule. |
| `glossaire_pinel` | Define a term used in the Pinel scheme. |
| `textes_reference_pinel` | List the official texts that govern the Pinel scheme. |

## Docs

- Website: https://www.reseau-lysi-immobilier.com/ma-sortie-pinel.html
- MCP server: https://www.reseau-lysi-immobilier.com/mcp

Logo is the Réseau LYSI Immobilier logo from the vendor's plugin submission.

## License

MIT
