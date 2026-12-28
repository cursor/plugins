# Molecular Pour

Cursor plugin that connects agents to [Molecular Pour](https://molecularpour.com) through Molecular Pour's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Molecular Pour is a drink library built on flavor chemistry: each ingredient is mapped to its aroma compounds, and drinks bring together ingredients that share or complement them.

Three read-only tools, no account needed:
- search: drinks by name, ingredient, flavor or style, with exclusions ("without egg white")
- fetch: opens a drink. Zero-proof drinks come with the full recipe; a drink with alcohol comes with its description, first ingredients and a link to its page, where the measures open after an age check
- find_pairings: what goes with an ingredient, and why

It sells nothing.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Molecular Pour** and click Install.

Or run `/add-plugin molecular-pour`.

## MCP

```json
{
  "mcpServers": {
    "molecular-pour": {
      "type": "http",
      "url": "https://molecularpour.com/mcp"
    }
  }
}
```

Molecular Pour's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Drinks | Search the drink library and open a drink. | `search`, `fetch` |
| Pairings | Find what goes with an ingredient, spirit or bottle. | `find_pairings` |
| Events | Plan a drinks menu for a gathering, then get its shopping list and recipes. | `plan_event_menu`, `get_event_shopping_list`, `get_event_recipes` |

## Docs

- Website: https://molecularpour.com
- Server URL: https://molecularpour.com/mcp

Logo is the Molecular Pour logo from the vendor's plugin submission.

## License

MIT
