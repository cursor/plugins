# OctoThinks

Cursor plugin that connects agents to [OctoThinks](https://www.octothinks.com) through OctoThinks's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Free, read-only access to hundreds of reviewed decision templates from OctoThinks. Each one has options, weighted criteria and plain-language reasons, for life, career and product decisions, in six languages. Agents can search the catalogue and open a template, and every template links to the matching page on octothinks.com, where people can adjust the weights themselves.

## Install

Open Cursor Settings -> Plugins, search for **OctoThinks**, and click **Install**. Or run:

```
/add-plugin octothinks
```

## MCP

```json
{
  "mcpServers": {
    "octothinks": {
      "type": "http",
      "url": "https://mcp.octothinks.com/"
    }
  }
}
```

OctoThinks is a public MCP server. No sign-in required.

## What agents can do

### Decision templates

| Tool | Description |
| --- | --- |
| `search_octothinks_presets` | Search the catalogue of decision templates in one supported language. |
| `get_octothinks_preset` | Open one decision template in a supported language. |

### Scoring

| Tool | Description |
| --- | --- |
| `score_decision_matrix` | Rank options with the same weighted average the OctoThinks website uses. |
| `find_tipping_point` | Find the smallest change to one criterion's weight that would put a new option in first place. |
| `mint_interactive_matrix_url` | Get an octothinks.com link that opens a template with your chosen weights. |

## Docs

- Website: https://www.octothinks.com
- MCP server: https://mcp.octothinks.com/

Logo is the OctoThinks logo from the vendor's plugin submission.

## License

MIT
