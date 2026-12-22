# Tally

Cursor plugin that connects agents to [Tally](https://tally.so) through Tally's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create, edit, and analyze free forms directly inside Grok, with the Tally plugin. Simply describe what you need, and Tally builds a complete form with the right questions, structure, logic, and design: surveys, quizzes, registration and application forms, contact forms, event signups, and more.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Tally** and click Install.
3. Complete the Tally sign-in prompt.

Or run `/add-plugin tally`.

## MCP

```json
{
  "mcpServers": {
    "tally": {
      "type": "http",
      "url": "https://api.tally.so/mcp"
    }
  }
}
```

Tally supports OAuth 2.0 with dynamic client registration and PKCE (S256), so there is no client ID or API key to configure. Each person signs in with their own Tally account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Workspaces and forms | List workspaces and forms, load a form, create new forms, set titles, publish forms and delete forms | `list_workspaces`, `list_forms`, `load_form`, `create_new_form`, `set_form_title`, `publish_form`, `delete_forms` |
| Blocks, layout and logic | List, create, configure and move blocks, update text, reorder questions and pages, set column layouts, apply conditional logic and remove blocks, questions or pages | `list_blocks`, `create_blocks`, `configure_blocks`, `update_text`, `move_blocks`, `reposition_questions`, `reposition_pages`, `set_column_layout`, `apply_logic`, `remove_blocks`, `remove_questions`, `remove_pages` |
| Styling, settings and translations | Update form settings, manage translations, update styling, inspect and update custom CSS and extract a brand from a website | `update_settings`, `manage_translations`, `update_styling`, `inspect_custom_css`, `update_custom_css`, `extract_brand` |
| Submissions and analytics | Fetch and delete submissions and read form insights | `fetch_submissions`, `delete_submissions`, `fetch_insights` |
| Webhooks | List, create, update and delete webhooks | `list_webhooks`, `create_webhook`, `update_webhook`, `delete_webhook` |
| Reference, docs and feedback | Read reference material, search Tally documentation and send product feedback | `read_reference`, `search_documentation`, `send_feedback` |

## Docs

- Website: https://tally.so
- MCP docs: https://tally.so/help/mcp
- MCP server URL: https://api.tally.so/mcp

Logo is the Tally logo from the vendor's plugin submission.

## License

MIT
