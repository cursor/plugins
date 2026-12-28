# Sleek

Cursor plugin that connects agents to [Sleek](https://sleek.design) through Sleek's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Sleek designs real, editable mobile app screens from a plain-language brief. Describe your app, such as "a plant shop with onboarding, home, product detail, cart, and profile", and Sleek's design agent builds the whole screen set in one run and shows it right in the chat. When the design is ready, your agent pulls each screen's code from Sleek and builds the working app on top of it, so the app looks designed instead of generic. You also get a project link to open, edit, and export the designs.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Sleek**.
3. Click **Install**, then complete the Sleek sign-in prompt.

Or run `/add-plugin sleek` in chat.

## MCP

```json
{
  "mcpServers": {
    "sleek": {
      "type": "http",
      "url": "https://sleek.design/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Sleek sign-in at `sleek.design`. Sleek supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Sleek account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `list_projects`, `create_project`, `get_project`, `delete_project`, `list_components`, `get_component`, `list_references`, `design`, `get_design_run`, `cancel_design_run`, `screenshot`, `show_project`, `search_mentions`, `get_project_view`, `open_sleek` |

## Docs

- Website: https://sleek.design
- Server URL: https://sleek.design/api/mcp

Logo is the Sleek logo from the vendor's plugin submission.

## License

MIT
