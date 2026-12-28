# OneNote

Cursor plugin that connects agents to [Microsoft OneNote](https://www.onenote.com) through Cursor's remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Browse notebooks and sections, read pages, and create or update OneNote notes in the signed-in Microsoft account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **OneNote**.
3. Click **Install**, then complete the Microsoft sign-in prompt.

Or run `/add-plugin onenote` in chat.

## MCP

```json
{
  "mcpServers": {
    "onenote": {
      "type": "http",
      "url": "https://api.cursor.com/rest-mcp/onenote/mcp"
    }
  }
}
```

Auth is OAuth 2.0 against Microsoft (Entra ID). Cursor prompts for Microsoft sign-in when the plugin connects.

## Docs

- OneNote API (Microsoft Graph): https://learn.microsoft.com/en-us/graph/api/resources/onenote-api-overview
- Microsoft Graph overview: https://learn.microsoft.com/en-us/graph/overview

Logo is the official Microsoft OneNote product icon, placed on a white tile with padding so it reads well in the Cursor UI.

## License

MIT
