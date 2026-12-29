# LabCanvas

Cursor plugin that connects agents to [LabCanvas](https://www.labcanvas.com) through LabCanvas's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

LabCanvas makes scientific figures and slide decks from a chat, as layers you can edit. Draw figures from science objects, icons, shapes, connectors, tables and equations, lay out journal figures with lettered panels, build slides with speaker notes, or start from a template. Each design comes with a link to open it in the LabCanvas editor. Needs LabCanvas Pro.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **LabCanvas**.
3. Click **Install**, then complete the LabCanvas sign-in prompt.

Or run `/add-plugin labcanvas` in chat.

## MCP

```json
{
  "mcpServers": {
    "labcanvas": {
      "type": "http",
      "url": "https://api.labcanvas.com/mcp"
    }
  }
}
```

LabCanvas supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own LabCanvas account.

## What agents can do

| Category | Tools |
| --- | --- |
| Designs | `list_designs`, `get_design`, `rename_design`, `undo_last_change` |
| Objects, icons and templates | `search_objects`, `get_object_settings`, `search_icons`, `list_templates` |
| Create figures and slides | `create_figure`, `create_journal_figure`, `create_slides`, `create_design_from_template` |
| Elements and tables | `add_elements`, `update_elements`, `delete_elements`, `duplicate_elements`, `update_table`, `arrange_elements`, `group_elements`, `ungroup_elements` |
| Slides | `add_slides`, `update_slides`, `move_slide`, `duplicate_slide`, `delete_slides` |

## Docs

- Website: https://www.labcanvas.com
- Server URL: https://api.labcanvas.com/mcp

Logo is the LabCanvas logo from the vendor's plugin submission.

## License

MIT
