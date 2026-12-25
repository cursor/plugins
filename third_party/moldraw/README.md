# MolDraw

Cursor plugin that connects agents to [MolDraw](https://www.moldraw.com) through MolDraw's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

MolDraw draws and edits chemical structures, reaction schemes and curly-arrow mechanisms from a chat. Find compounds by name or CAS number, check structures, read formula and molecular weight, and export SVG, PNG, PDF or ChemDraw files.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **MolDraw**.
3. Click **Install**, then complete the MolDraw sign-in prompt.

Or run `/add-plugin moldraw` in chat.

## MCP

```json
{
  "mcpServers": {
    "moldraw": {
      "type": "http",
      "url": "https://mcp.moldraw.com/mcp"
    }
  }
}
```

MolDraw supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Category | Tools |
| --- | --- |
| Find compounds and templates | `search_molecule`, `get_molecule`, `search_templates`, `insert_template` |
| Draw and edit structures | `create_structure`, `modify_structure`, `assign_stereo`, `delete_drawing_items` |
| Reactions and mechanisms | `build_reaction_scheme`, `draw_mechanism` |
| Check structures and properties | `check_structure`, `inspect_structure`, `get_properties` |
| Convert and export | `convert_structure`, `export_structure` |
| Saved designs | `list_designs`, `open_design`, `save_design` |
| Editor | `list_editor_tools`, `editor_action` |

## Docs

- Website: https://www.moldraw.com
- Server URL: https://mcp.moldraw.com/mcp

Logo is the MolDraw logo from the vendor's plugin submission.

## License

MIT
