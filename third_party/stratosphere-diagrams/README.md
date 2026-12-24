# Stratosphere Diagrams

Cursor plugin that connects agents to [Stratosphere Diagrams](https://stratospherediagrams.app/connect) through Stratosphere Diagrams's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Describe your architecture and preview the diagram in Grok. Open the same saved diagram in Stratosphere to edit or share it. Create and revise AWS, Azure and Google Cloud diagrams, flowcharts, ERDs and C4 models. A Stratosphere account is required. Plan limits and workspace permissions apply.

## Install

In Cursor, open **Settings -> Plugins**, search for **Stratosphere Diagrams**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin stratosphere-diagrams
```

## MCP

```json
{
  "mcpServers": {
    "stratosphere-diagrams": {
      "type": "http",
      "url": "https://mcp.stratospherediagrams.app/mcp/v2"
    }
  }
}
```

Stratosphere Diagrams supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own Stratosphere account.

## What agents can do

### Workspaces, Folders, and Discovery

| Tool | Description |
| --- | --- |
| `list-workspaces` | List shared workspaces and whether you can edit them |
| `list-folders` | List folders in the chosen workspace |
| `list-diagrams` | List saved diagrams and editor links in a workspace or folder |
| `list-services` | Find valid cloud service IDs by name, provider, or category |
| `diagram-schema` | Get the document JSON schema (schemaVersion 2 for cloud/system/ERD, 3 for C4) |
| `get-account-capabilities` | Read the plan's diagram allowance and permissions |

### Reading and Previewing Diagrams

| Tool | Description |
| --- | --- |
| `get-diagram` | Read a saved diagram and its revision |
| `preview-diagram` | Show an overview of a diagram without changing it |

### Building and Editing Diagrams

| Tool | Description |
| --- | --- |
| `build-erd` | Build an ERD document with automatic layout without saving |
| `build-flowchart` | Build a flowchart document with automatic layout without saving |
| `create-diagram` | Save a new diagram |
| `update-diagram` | Replace a whole saved diagram |
| `edit-diagram` | Apply up to 100 targeted node or edge add, update, or remove operations |
| `add-diagram-elements` | Add nodes and connections in one batch |
| `tidy-diagram` | Re-lay out a saved diagram to make it easier to read |

## Docs

- Website: https://stratospherediagrams.app/connect
- MCP Server URL: https://mcp.stratospherediagrams.app/mcp/v2

Logo is the Stratosphere Diagrams logo from the vendor's plugin submission.

## License

MIT
