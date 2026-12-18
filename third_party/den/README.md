# Den

Cursor plugin that connects agents to [Den](https://den.talk) through Den's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Your friends, in the assistant you already use: leave each other thoughts, play games together, and ask what's waiting for you.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Den**.
3. Click **Install**, then complete the Den sign-in prompt with your phone number.

Or run `/add-plugin den` in chat.

## MCP

```json
{
  "mcpServers": {
    "den": {
      "type": "http",
      "url": "https://den.talk/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE through Den sign-in at `den.talk` using your phone number. Den supports dynamic client registration, so there is no client ID, client secret, or API key to configure.

## What agents can do

| Tool | Capabilities |
| --- | --- |
| `read` | Read-only access to check what's waiting for you, read messages, notes, and game state |
| `write` | Save personal notes, send thoughts and messages to friends or groups, and take turns in games |

This summary comes from Den's published plugin repository (`github.com/get-den/den`); the server is the source of truth for tool schemas and annotations.

## Docs

- Website: https://den.talk
- Server URL: https://den.talk/mcp
- Upstream repo: https://github.com/get-den/den
- Privacy: https://den.talk/privacy
- Terms: https://den.talk/terms
- Support: support@den.talk

Logo is Den's mark from `github.com/get-den/den`, resized to 256×256.

## License

MIT
