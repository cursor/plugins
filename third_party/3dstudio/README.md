# 3Dstudio.co AI Render Studio

Cursor plugin that connects agents to [3Dstudio.co AI Render Studio](https://3dstudio.co/tools/ai-render/) through 3Dstudio.co AI Render Studio's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Turn a screenshot of your SketchUp, Revit, Rhino, Archicad or Blender model, a sketch, a floor plan or a room photo into a photoreal architectural render. Then ask for changes: materials, furniture or light. Your first render is free, no credit card.

## Install

In Cursor, open **Settings -> Plugins**, search for **3Dstudio.co AI Render Studio**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin 3dstudio
```

## MCP

```json
{
  "mcpServers": {
    "3dstudio": {
      "type": "http",
      "url": "https://app.3dstudio.co/api/mcp/auth"
    }
  }
}
```

3Dstudio.co supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own 3Dstudio.co account.

## What agents can do

### Creating Renders

| Tool | Description |
| --- | --- |
| `render_screenshot` | Render a screenshot |
| `render_model_file` | Render a model file |
| `render_cad_plan` | Render a CAD plan |
| `render_stl_product` | Render an STL product |
| `render_options` | Render options |
| `list_looks` | List looks |

### Editing and Variations

| Tool | Description |
| --- | --- |
| `change_render` | Change a render |
| `rerun_render` | Rerun a render |
| `fix_area` | Fix an area |
| `extend_render` | Extend a render |
| `relight` | Relight |
| `colour_variants` | Colour variants |
| `other_view` | Other view |
| `upscale_hd` | Upscale to HD |

### Rooms and Staging

| Tool | Description |
| --- | --- |
| `redesign_room` | Redesign a room |
| `stage_room` | Stage a room |

### Animation

| Tool | Description |
| --- | --- |
| `animate_render` | Animate a render |
| `get_animation` | Get an animation |

### Managing Renders

| Tool | Description |
| --- | --- |
| `list_renders` | List renders |
| `get_render` | Get a render |
| `cancel_render` | Cancel a render |

### Uploads and Images

| Tool | Description |
| --- | --- |
| `start_upload` | Start an upload |
| `upload_render_image` | Upload a render image |
| `describe_image` | Describe an image |

### Account and Feedback

| Tool | Description |
| --- | --- |
| `get_credits` | Get credits |
| `send_feedback` | Send feedback |

## Example prompts

- Render my SketchUp screenshot as a photoreal exterior at dusk.
- Turn this floor plan into a furnished 3D view.
- Keep the building as it is and change the facade to light timber.

## Docs

- Website: https://3dstudio.co/tools/ai-render/
- MCP Server URL: https://app.3dstudio.co/api/mcp/auth

Logo is the 3Dstudio.co AI Render Studio logo from `app.3dstudio.co`.

## License

MIT
