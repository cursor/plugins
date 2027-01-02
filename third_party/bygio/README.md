# Bygio

Cursor plugin that connects agents to [Bygio](https://bygio.ai) through Bygio's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Bygio turns a plain description of a house, extension, garage or shed into a 3D model with floor plans, elevations, sections, a site plan and a drainage plan. You can change the building in words, move it, look at the drawings, download PDF, DXF and IFC files, and get a life cycle assessment and an energy calculation. It covers small buildings of up to two storeys. The result is a concept design, not a finished building permit. Connecting is free. Designing uses credits on your Bygio account, and packages are bought on bygio.ai. Tools can also delete projects and versions when you ask.

## Install

Open Cursor Settings -> Plugins, search for **Bygio**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin bygio
```

## MCP

```json
{
  "mcpServers": {
    "bygio": {
      "type": "http",
      "url": "https://bygio.ai/mcp/directory"
    }
  }
}
```

Bygio requires OAuth sign-in with a Bygio account.

## What agents can do

### Projects

| Tool | Description |
| --- | --- |
| `list_projects` | List your Bygio projects, newest first, with address, newest version, and a link. |
| `search` | Search your Bygio projects by name, messages, files, and links. |
| `create_project` | Start a project from a written brief and get a 3D building with floor plans, facades, a section, and a site plan. |
| `import_3d_model` | Import your own 3D model as a project's building, with drawings and a parts list. |
| `bring_building_into_project` | Copy a project's building, with every version, into another project. |
| `update_project` | Rename, archive, or unarchive a project. |
| `delete_project` | Permanently delete an archived project with its building, versions, drawings, files, and messages. |
| `get_project_details` | Read the details shown on a project's drawings and permit application. |
| `update_project_details` | Change the details shown on a project's drawings and permit application. |
| `get_files` | List the files stored in one project. |

### Design and editing

| Tool | Description |
| --- | --- |
| `send_message` | Ask Bygio for a design change, answer its question, or ask about the design in an existing project. |
| `get_status` | Wait for Bygio's current work in a project and get its reply and the building. |
| `stop_work` | Stop the work Bygio is doing in a project. |
| `get_conversation` | Read the messages between you and Bygio in one project. |
| `get_edit_map` | List what can be edited in a version, such as walls, windows, doors, roof edges, and levels. |
| `edit_building` | Make exact edits to windows, doors, walls, heights, roof, foundation, colours, and materials, or undo and redo them. |
| `move_building` | Move a building on the plot. |
| `get_roof_anchoring` | Read where the floor plans show the roof anchored to the foundation. |
| `update_roof_anchoring` | Change where the floor plans show the roof anchored to the foundation. |
| `list_versions` | List a building's versions with what changed in each. |
| `restore_version` | Make an older version of the building the current one. |

### Drawings and models

| Tool | Description |
| --- | --- |
| `show_model` | Show a project's building as an interactive 3D view with its drawings. |
| `show_drawings` | Show a project's 2D drawings with dimensions. |
| `look_at_drawings` | Get a project's drawing sheets as images for reading, checking, or comparing. |
| `export_drawings` | Get download links for drawings as PDF or DXF, or the model as SKP, IFC, or GLB. |

### Permits

| Tool | Description |
| --- | --- |
| `get_permit_fields` | Read the fields of a project's building permit application. |
| `update_permit_fields` | Set fields of a project's building permit application. |
| `get_applications` | Read the permit applications recorded in Bygio, with status, case number, and latest message. |
| `get_declaration` | Get a download link for the project's declaration of technical conditions as a PDF in Danish. |

### Energy, life cycle and costs

| Tool | Description |
| --- | --- |
| `calculate_energy_frame` | Calculate a version's energy frame and store it with a PDF report. |
| `get_energy_frame` | Read the building's stored energy frame and a link to its report. |
| `calculate_lca` | Calculate a version's life cycle assessment and store it with a PDF report. |
| `get_lca` | Read the building's stored life cycle assessment and a link to its report. |
| `get_parts_list` | Read an imported building's parts list and any stored shop prices. |
| `move_parts` | Move an item in an imported building's parts list to another building part. |
| `research_costs` | Look up building costs, sale prices of similar buildings, and savings and grants, with sources. |

### Account and support

| Tool | Description |
| --- | --- |
| `get_account` | Show your Bygio plan, credits left, credits used, and number of projects. |
| `contact_support` | Send a message to Bygio's support team, who answer by email. |
| `get_support_cases` | Read your support cases and where each stands. |

## Docs

- Website: https://bygio.ai
- MCP server: https://bygio.ai/mcp/directory

Logo is the Bygio logo from the vendor's plugin submission.

## License

MIT
