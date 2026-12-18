# Instafill.ai

Cursor plugin that connects agents to [Instafill.ai](https://instafill.ai) through Instafill.ai's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask the agent to fill any PDF form, and Instafill.ai reads every field, pulls the answers from what you already have (your files, saved profiles, or a few lines of text), and returns a completed PDF, flat non-fillable forms included. Search your form library, reuse your data across forms, and download the finished document without leaving the conversation.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Instafill.ai**.
3. Click **Install**, then complete the Instafill.ai sign-in prompt.

Or run `/add-plugin instafill` in chat.

## MCP

```json
{
  "mcpServers": {
    "instafill": {
      "type": "http",
      "url": "https://api.instafill.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Instafill.ai sign-in at `instafill.ai`. Instafill.ai supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Instafill.ai account.

## What agents can do

| Category | Tools |
| --- | --- |
| Forms | `list_forms`, `search_forms`, `get_form_details`, `upload_form` |
| Form fields | `get_form_fields`, `update_form_fields`, `update_field_dependencies` |
| Filling | `fill_form`, `check_form_fill_status`, `get_fill_inputs` |
| Filled forms | `list_filled_forms`, `get_filled_form_data`, `download_filled_form` |
| Profiles | `list_profiles`, `get_profile_details`, `create_profile`, `update_profile_name`, `update_profile_text_info`, `upload_profile_files` |

## Docs

- Website: https://instafill.ai
- Server URL: https://api.instafill.ai/mcp

Logo is the Instafill.ai logo from the vendor's plugin submission.

## License

MIT
