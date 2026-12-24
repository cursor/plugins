# Cinebody

Cursor plugin that connects agents to [Cinebody](https://www.cinebody.com) through Cinebody's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Real people film it. Cinebody does the rest - now right inside chat. Cinebody turns a brand's community into its content team: brands share a shot list, real people film clips on their phones with real-time coaching from our AI Director, and clips land in the workspace scored out of 10. Connect Cinebody via OAuth 2.1 to check what came in since yesterday, pull highest-rated clips, review Director notes, create projects and shot lists, message contributors, and assemble finished videos with captions, music, and titles.

## Install

In Cursor, open **Settings -> Plugins**, search for **Cinebody**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin cinebody
```

## MCP

```json
{
  "mcpServers": {
    "cinebody": {
      "type": "http",
      "url": "https://app.cinebody.com/api/v1/mcp"
    }
  }
}
```

Cinebody uses OAuth 2.1 with dynamic client registration and Client ID Metadata Documents (CIMD), so there is no client ID or API key to configure. Each person signs in with their own Cinebody account.

## What agents can do

### Projects and Workspace

| Tool | Description |
| --- | --- |
| `list_projects` | List projects |
| `get_project` | Get a project |
| `draft_project` | Draft a project |
| `create_project` | Create a project |
| `update_project` | Update a project |
| `whats_new` | See what is new in the workspace |
| `workspace_info` | Get workspace information |
| `workspace_usage` | Get workspace usage |

### Shot Lists

| Tool | Description |
| --- | --- |
| `add_shot` | Add a shot |
| `update_shot` | Update a shot |
| `remove_shot` | Remove a shot |
| `reorder_shots` | Reorder shots |

### Clips

| Tool | Description |
| --- | --- |
| `find_clips` | Find clips |
| `get_clip` | Get a clip |
| `remove_clip` | Remove a clip |

### Cuts and Videos

| Tool | Description |
| --- | --- |
| `list_cuts` | List cuts |
| `get_cut` | Get a cut |
| `rename_cut` | Rename a cut |
| `remove_cut` | Remove a cut |
| `cut_stage` | Work with the stage of a cut |
| `get_video` | Get a video |
| `make_video` | Make a video |
| `change_video` | Change a video |

### AI Director

| Tool | Description |
| --- | --- |
| `ask_director` | Ask the AI Director |
| `get_director_suggestions` | Get suggestions from the AI Director |
| `decide_director_suggestion` | Decide on a suggestion from the AI Director |

### Contributors

| Tool | Description |
| --- | --- |
| `list_contributors` | List contributors |
| `send_message` | Send a message |

## Docs

- Website: https://www.cinebody.com
- MCP Server URL: https://app.cinebody.com/api/v1/mcp

Logo is the Cinebody logo from the vendor's plugin submission.

## License

MIT
