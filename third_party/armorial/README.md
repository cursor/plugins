# Armorial

Cursor plugin that connects agents to [Armorial](https://armorial.io) through Armorial's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Armorial keeps a brand's guidelines in one brandbook: tone of voice, writing rules, colours, fonts and logo files. Connect it and the agent reads the published version, so it writes and designs on brand: posts in the right voice, the right colours and fonts in code, the right logo file for a dark background. Read-only, and it only sees the brands you allow.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Armorial**.
3. Click **Install**, then complete the Armorial sign-in prompt.

Or run `/add-plugin armorial` in chat.

## MCP

```json
{
  "mcpServers": {
    "armorial": {
      "type": "http",
      "url": "https://mcp.armorial.io/mcp"
    }
  }
}
```

Auth is OAuth through Armorial sign-in at `app.armorial.io`. Armorial supports dynamic client registration and CIMD with PKCE, so there is no client ID or API key to configure. Each person signs in with their own Armorial account and chooses which brands to allow.

## What agents can do

| Category | Tools |
| --- | --- |
| Brands | `list_brands` (list brands the connection can read), `get_brand_overview` (get brand overview and brandbook index) |
| Guidelines and assets | `get_voice` (read tone of voice, writing rules, and glossary), `get_visual_identity` (read colours, typography, logo rules, and photography), `get_logo` (get a download link for a logo file) |
| Search and read | `search` (search text across brandbook pages, blocks, and files), `fetch` (read one item by id) |

## Docs

- Website: https://armorial.io
- Server URL: https://mcp.armorial.io/mcp

Logo is the Armorial logo from the vendor's plugin submission.

## License

MIT
