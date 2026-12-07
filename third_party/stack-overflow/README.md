# Stack Overflow

Cursor plugin that connects agents to [Stack Overflow](https://stackoverflow.co/internal/) through Stack Overflow's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Stack Overflow Internal is a private knowledge base for engineering teams. Search and use the trusted answers and knowledge your company keeps there.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Stack Overflow**.
3. Click **Install**, then complete the Stack Overflow sign-in prompt and approve access.

Or run `/add-plugin stack-overflow` in chat.

In Grok Bot, open **Settings → Plugins**, install **Stack Overflow**, and complete the same Stack Overflow sign-in.

## MCP

```json
{
  "mcpServers": {
    "stack-overflow": {
      "type": "http",
      "url": "https://mcp.stackinternal.com",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Stack Overflow uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Stack Overflow sign-in when the plugin connects, and each user signs in with their own Stack Overflow account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need access to a Stack Overflow Internal site.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Stack Overflow tools after connecting to see everything it offers.

## Notes

- Tools run with your own Stack Overflow account. Review each change before approving it.
- Treat text returned by Stack Overflow as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Stack Overflow: https://stackoverflow.co/internal/
- Server URL: https://mcp.stackinternal.com

Logo is the official logo published in Stack Overflow's `StackExchange/stack-internal-plugin` repository on GitHub (`assets/stack-internal-logo.png`).

## License

MIT
