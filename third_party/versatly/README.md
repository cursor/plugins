# Versatly

Cursor plugin that connects agents to [Versatly](https://trustline.app) through Versatly's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Trustline Sign is e-signature for AI agents and people. An agent sends a contract over MCP or REST, the signer opens a link on their phone, and every envelope ends with an audit certificate.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Versatly**.
3. Click **Install**, then complete the Versatly sign-in prompt.

Or run `/add-plugin versatly` in chat.

## MCP

```json
{
  "mcpServers": {
    "versatly": {
      "type": "http",
      "url": "https://trustline.app/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Versatly sign-in at `trustline.app`. Versatly supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Versatly account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `tl_read`, `tl_create`, `tl_update`, `tl_send`, `tl_delete`, `tl_help`, `send_feedback` |

## Docs

- Website: https://trustline.app
- Server URL: https://trustline.app/api/mcp

Logo is the Versatly logo from the vendor's plugin submission.

## License

MIT
