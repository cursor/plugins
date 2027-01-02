# Kamai

Cursor plugin that connects agents to [Kamai](https://kamai.io) through Kamai's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Kamai turns PDF construction drawings into takeoff data: on floor plans it detects rooms, walls, doors, windows, stairs, elevators and plumbing fixtures and measures areas, lengths and door and window widths; it also reads the words and tables (schedules) printed on a sheet. Create projects, add PDF drawings and read takeoff quantities straight from a conversation. Sign in with your Kamai account; no API key.

## Install

Open Cursor Settings -> Plugins, search for **Kamai**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin kamai
```

## MCP

```json
{
  "mcpServers": {
    "kamai": {
      "type": "http",
      "url": "https://mcp.kamai.io/mcp"
    }
  }
}
```

Kamai requires OAuth sign-in with a Kamai account.

## What agents can do

### Projects and access

| Tool | Description |
| --- | --- |
| `create_project` | Create a new Kamai project to hold blueprints. |
| `update_project` | Change a project's name, description, or door handing convention. |
| `view_projects` | Show your construction drawings, grouped in projects, in an interactive panel. |
| `open_kamai` | Open the Kamai app in a panel to browse projects, view plans, and read takeoff quantities. |
| `kamai_view` | Change what the open Kamai panel shows, such as opening a sheet, highlighting elements, or zooming. |
| `list_project_access` | List who has access to a project and what each person can do. |
| `invite_to_project` | Invite a person to a project by email as viewer or editor. |
| `change_project_role` | Change a person's role on a project to viewer or editor. |
| `revoke_project_invite` | Revoke a pending invitation to a project. |

### Blueprints

| Tool | Description |
| --- | --- |
| `list_blueprints` | List blueprints with their names, IDs, and whether they are ready, grouped by project. |
| `view_blueprint` | Show a blueprint page with its takeoff shapes drawn on top. |
| `view_upload` | Open an upload panel to add a PDF, DWG, or DXF drawing and watch Kamai process it. |
| `get_sheet_text` | Read the words printed on one sheet, such as labels, notes, dimensions, and room names. |
| `get_printed_tables` | Read tables printed on sheets, such as door, window, room finish, and equipment schedules. |
| `set_scale` | Set a blueprint's drawing scale. |
| `set_rotation` | Turn how a blueprint sheet is shown. |

### Takeoff

| Tool | Description |
| --- | --- |
| `view_takeoff` | Show the takeoff summary of one drawing, grouped by areas, lines, and objects. |
| `count_elements` | Count elements on a project's blueprints and add up their measurements. |
| `find_elements` | List rooms, walls, doors, windows, fixtures, or words on a project's blueprints, with their measurements. |
| `list_elements` | Get the outlines and positions of a blueprint's elements. |
| `get_geometry` | Find where elements are on one blueprint, with their corners, size, and area. |
| `calculate_wall_surface_area` | Calculate the net wall surface area of rooms, minus doors and windows. |
| `render_table` | Show a table where each row highlights its elements on the blueprint. |
| `export` | Export a marked-up plan or a table and get a temporary download link. |
| `download_plan` | Make a PDF of a blueprint with its detected elements drawn on it. This is the older name for exporting a plan with `export`. |

### Editing takeoff data

| Tool | Description |
| --- | --- |
| `edit_drawing` | Add, delete, retype, or rename elements on one blueprint, or move them between folders. |
| `undo_edit` | Reverse one batch of drawing edits. |
| `update_elements` | Rename or recolour elements or folders on a blueprint. |
| `move_elements` | Move elements or folders into a folder on the same blueprint. |
| `set_opening_type` | Set the type of a door or window. |
| `set_opening_height` | Set the height, sill, and width of doors and windows from the figures you give. |
| `list_folders` | List a blueprint's legend folders. |
| `create_folder` | Create a folder on a blueprint. |
| `create_folders` | Create up to 200 folders on a blueprint in one call, or copy an existing folder tree. |

### Markups

| Tool | Description |
| --- | --- |
| `list_markups` | List the revision clouds, highlights, and notes drawn on a sheet. |
| `add_markup` | Draw a markup on a sheet that the whole project can see. |
| `update_markup` | Move, reshape, restyle, or retext a markup. |
| `delete_markup` | Remove a markup from a sheet for everyone on the project. |
| `clip_markups` | Make a one-page PDF of one area of a sheet with its markups, a title block, and a list of the notes. |

### Project files

| Tool | Description |
| --- | --- |
| `browse_project_files` | Browse one folder of a project's uploaded files and folders. |
| `list_project_files` | List every file in a project that you can open. |
| `get_project_file_link` | Get a temporary download link to one project file. |
| `create_project_folder` | Create a folder in a project's files. |
| `rename_project_item` | Rename a file or folder in a project. |
| `move_project_item` | Move a file or folder to another folder in the same project. |
| `trash_project_item` | Move a file or folder to the project's trash. |
| `restore_project_item` | Restore a file or folder from the project's trash. |
| `list_project_files_trash` | List the items in a project's trash. |

### 3D models

| Tool | Description |
| --- | --- |
| `get_3d_model_summary` | Get an IFC model's status, storeys, object counts, quantities, and properties. |
| `find_3d_elements` | List the objects of an IFC model that match a filter. |
| `sum_3d_quantities` | Add up quantities over an IFC model's objects, grouped by storey, class, type, or room. |
| `get_3d_model_file` | Get a temporary download link to the original IFC file. |
| `rename_3d_model` | Rename an IFC model. |
| `move_3d_model` | Move an IFC model to another folder in the project's files. |
| `reprocess_3d_model` | Convert an IFC model again from its stored file. |
| `trash_3d_model` | Move an IFC model to the project's trash. |
| `restore_3d_model` | Restore an IFC model from the project's trash. |

### Processing jobs

| Tool | Description |
| --- | --- |
| `list_jobs` | List a project's processing jobs, newest first, with status, progress, and errors. |
| `get_job` | Get one processing job's status, progress, and error. |
| `cancel_job` | Cancel a processing job that is still pending or running. |
| `quote_reprocess` | Check which sheets can be analysed again and the pages it would charge. It runs nothing and charges nothing. |
| `reprocess_sheets` | Run the re-process for the sheets in a quote. |

## Docs

- Website: https://kamai.io
- MCP server: https://mcp.kamai.io/mcp

Logo is the Kamai logo from the vendor's plugin submission.

## License

MIT
