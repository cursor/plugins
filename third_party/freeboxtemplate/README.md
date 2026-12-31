# FreeBoxTemplate

Cursor plugin that connects agents to [FreeBoxTemplate](https://freeboxtemplate.com) through FreeBoxTemplate's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find FEFCO and ECMA box templates, check size limits, and calculate flat sheet sizes with a link to the dieline editor.

## Install

Open Cursor Settings -> Plugins, search for **FreeBoxTemplate**, and click **Install**. Or run:

```
/add-plugin freeboxtemplate
```

## MCP

```json
{
  "mcpServers": {
    "freeboxtemplate": {
      "type": "http",
      "url": "https://freeboxtemplate.com/mcp"
    }
  }
}
```

FreeBoxTemplate is a public MCP server. No sign-in required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_box_templates` | Search FEFCO and ECMA box templates by words, category, code, or a quick size fit. |
| `get_box_template` | Get board thicknesses, size limits, default sizes, formats, and the editor link for one box template. |
| `get_box_dieline` | Validate a box size and board thickness, calculate flat blank sizes, cut and crease totals, and paper fit, and return a link to the prefilled dieline editor. |

## Docs

- Website: https://freeboxtemplate.com
- MCP server: https://freeboxtemplate.com/mcp

Logo is the FreeBoxTemplate logo provided by FreeBoxTemplate.

## License

MIT
