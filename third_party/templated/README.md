# Templated

Cursor plugin that connects agents to [Templated](https://templated.io/), the API for generating images, PDFs, and videos from saved design templates, through Templated's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Render templates into PNG, JPG, or WebP images, PDFs, and MP4 videos with new text, images, and colors, and merge renders into one PDF; list, read, create, update, clone, and delete templates and their layers and pages; organize templates in folders; manage uploaded images and custom fonts; and check the account's render usage. Typical outputs are social media posts, banners, Open Graph images, certificates, and invoices.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Templated**.
3. Click **Install**, then complete the Templated sign-in prompt and approve access.

Or run `/add-plugin templated` in chat.

In Grok Bot, open **Settings → Plugins**, install **Templated**, and complete the same Templated sign-in.

## MCP

```json
{
  "mcpServers": {
    "templated": {
      "type": "http",
      "url": "https://mcp.templated.io/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE and dynamic client registration against Templated's authorization server at `api.templated.io`. Cursor or Grok Bot prompts for Templated sign-in (email and password, or Google) when the plugin connects, so there is no API key or client ID to configure. New users can create an account on the same page. There are no OAuth scopes: a connection reaches the signed-in account's templates, renders, folders, uploads, and fonts, and nothing else.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Renders | `get_render`, `list_renders`, `list_template_renders` | `create_render`, `merge_renders`, `delete_render` |
| Templates | `list_templates`, `get_template`, `get_template_layers`, `get_template_pages` | `create_template`, `update_template`, `clone_template`, `delete_template` |
| Folders | `list_folders` | `create_folder`, `update_folder`, `delete_folder` |
| Uploads | `list_uploads` | `create_upload`, `delete_upload` |
| Fonts | `list_fonts` | `upload_font`, `delete_font` |
| Account | `get_account` | None |

Templated listed 25 tools at the time of writing: 11 read, 10 write, and 4 are deletes that cannot be undone. The hosted server is the source of truth for tool names and schemas; see [Templated's tool reference](https://github.com/templated-io/mcp-server-templated/blob/main/docs/tools.md) for the current list. Call `get_account` as a read-only smoke test after connecting; it returns the render usage for the current period.

## Notes

- Templated fills a saved design with the exact values it is given. It is template rendering, not AI image generation. Call `get_template_layers` before `create_render`: layer names are the keys `create_render` accepts, and unknown names are rejected before anything renders.
- Each `create_render` output and each `merge_renders` call counts toward the account's monthly render quota. Check `get_account` before a large batch. No tool changes a plan or charges a payment method.
- `create_render` waits for the file and returns each render with a status of `COMPLETED`, `PENDING`, or `FAILED`. If a call times out, check with `get_render` before rendering again to avoid duplicates. A multi-page template returns one render per page.
- `delete_render`, `delete_template`, `delete_upload`, and `delete_font` are permanent. `delete_folder` deletes only the folder and moves its templates to the top level. `update_template` with `replaceLayers: true` deletes layers missing from the request.
- Limits: renders are 100 to 5000 pixels per side, videos up to 90 seconds, uploads up to 10 MB, and list tools return up to 100 items per page. Only one update at a time runs per template; a concurrent `update_template` gets HTTP 429 with a retry hint.
- `create_render`, `create_template`, `create_upload`, and `upload_font` fetch the public URLs you pass; private network addresses are refused.
- Regenerating the account's API key in Templated revokes every connection. You can also revoke access by disconnecting the plugin in Cursor.

## Docs

- Templated MCP setup guide: https://templated.io/docs/integrations/mcp/
- MCP tool reference: https://github.com/templated-io/mcp-server-templated/blob/main/docs/tools.md
- Templated API docs: https://templated.io/docs
- Server URL: https://mcp.templated.io/mcp

Logo is the official logo published in Templated's `templated-io/mcp-server-templated` repository on GitHub (`assets/logo.png`).

## License

MIT
