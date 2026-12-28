# Plunko

Cursor plugin that connects agents to [Plunko](https://plunko.no) through Plunko's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search every Norwegian company, save lists as tables, follow company events and enrich rows with data from Plunko's sources.

## Install

In Cursor, open **Settings -> Plugins**, search for **Plunko**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin plunko`.

## MCP

```json
{
  "mcpServers": {
    "plunko": {
      "type": "http",
      "url": "https://plunko.no/api/mcp"
    }
  }
}
```

Plunko supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `bekreft` | bekreft |
| `foresla_berikelse` | foresla berikelse |
| `hent_filterverdier` | hent filterverdier |
| `hent_kjoring` | hent kjoring |
| `hent_kreditter` | hent kreditter |
| `hent_selskap` | hent selskap |
| `hent_signaler` | hent signaler |
| `hent_tabell` | hent tabell |
| `lag_tabell_fra_sok` | lag tabell fra sok |
| `lagre_signal` | lagre signal |
| `legg_til_rader` | legg til rader |
| `list_tabeller` | list tabeller |
| `sok_selskaper` | sok selskaper |

## Docs

- Website: https://plunko.no
- MCP Server: https://plunko.no/api/mcp

Logo is the Plunko logo from the vendor's plugin submission.

## License

MIT
