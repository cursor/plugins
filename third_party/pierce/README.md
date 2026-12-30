# Pierce

Cursor plugin that connects agents to [Pierce](https://hirepierce.com) through Pierce's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Turn your website into an interactive product demo in one sentence. No extension, no setup. Edit it by chat (replace names and figures everywhere; guided steps and product tours on copies made with the Pierce Chrome extension), make one demo link per prospect or for a whole list, and see who opened it. Connecting Pierce and making a demo are free today.

## Install

In Cursor, open **Settings -> Plugins**, search for **Pierce**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin pierce
```

## MCP

```json
{
  "mcpServers": {
    "pierce": {
      "type": "http",
      "url": "https://hirepierce.com/api/mcp/apps"
    }
  }
}
```

Pierce uses OAuth 2.1 with dynamic client registration and Client ID Metadata Documents (CIMD), so there is no client ID or API key to configure. Each person signs in with their own Pierce account.

## What agents can do

### Demos

| Tool | Description |
| --- | --- |
| `pierce_demo_get` | Get a demo |
| `pierce_demo_list` | List demos |
| `pierce_extension_captures` | View captures made with the Pierce Chrome extension |
| `pierce_demo_live_start` | Start a live demo |
| `pierce_demo_send_change` | Send a change to a demo |
| `pierce_demo_replace_text` | Replace text in a demo |
| `pierce_demo_remove_screen` | Remove a screen from a demo |

### Steps and Tours

| Tool | Description |
| --- | --- |
| `pierce_demo_add_step` | Add a step to a demo |
| `pierce_demo_edit_step` | Edit a demo step |
| `pierce_demo_move_step` | Move a demo step |
| `pierce_demo_remove_step` | Remove a demo step |
| `pierce_demo_add_tour` | Add a tour to a demo |
| `pierce_demo_edit_tour` | Edit a demo tour |
| `pierce_demo_remove_tour` | Remove a demo tour |

### Prospect Links

| Tool | Description |
| --- | --- |
| `pierce_demo_list_prospect_links` | List prospect links for a demo |
| `pierce_demo_create_prospect_link` | Create a demo link for one prospect |
| `pierce_demo_create_prospect_links` | Create demo links for a list of prospects |

### Brand Profile

| Tool | Description |
| --- | --- |
| `pierce_get_brand_profile` | Get the brand profile |
| `pierce_confirm_brand_profile` | Confirm the brand profile |
| `pierce_update_brand_profile` | Update the brand profile |

## Docs

- Website: https://hirepierce.com
- MCP Server URL: https://hirepierce.com/api/mcp/apps

Logo is the Pierce logo from the vendor's plugin submission.

## License

MIT
