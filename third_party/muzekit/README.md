# Muzekit

Cursor plugin that connects agents to [Muzekit](https://muzekit.com) through Muzekit's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Embed a white-label image, video and PDF editor in your product, with hosted templates, brand kits, storage and API renders.

## Install

In Cursor, open **Settings -> Plugins**, search for **Muzekit**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin muzekit`.

## MCP

```json
{
  "mcpServers": {
    "muzekit": {
      "type": "http",
      "url": "https://mcp.muzekit.com/mcp"
    }
  }
}
```

Muzekit supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | Tools |
| --- | --- |
| Muzekit | `add_brand_color`, `copy_library_template`, `create_asset_upload`, `create_template`, `delete_asset`, `delete_brand_item`, `delete_template`, `duplicate_template`, `get_audit_log`, `get_brand`, `get_editor`, `get_editor_settings`, `get_render`, `get_request_log`, `get_setup_guide`, `get_setup_status`, `get_template`, `get_template_document`, `get_template_parameters`, `get_template_version_document`, `get_usage`, `get_user`, `get_user_usage`, `list_activity`, `list_assets`, `list_connections`, `list_editors`, `list_environments`, `list_library`, `list_renders`, `list_sessions`, `list_team`, `list_template_versions`, `list_templates`, `list_user_designs`, `list_users`, `list_webhooks`, `pick_library_template`, `render`, `render_batch`, `share_template`, `unpick_library_template`, `update_brand_item`, `update_template`, `update_template_document` |

## Docs

- Website: https://muzekit.com
- MCP server: https://mcp.muzekit.com/mcp

Logo is the Muzekit logo from the vendor's plugin submission.

## License

MIT
