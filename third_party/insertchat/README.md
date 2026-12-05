# InsertChat

Cursor plugin that connects agents to [InsertChat](https://insertchat.com) through InsertChat's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run your InsertChat AI receptionist and AI chatbot: see the calls and chats that need you, prepare callback briefs and reply drafts, look up leads, review reports, and train your assistant on your website.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **InsertChat**.
3. Click **Install**, then complete the InsertChat sign-in prompt and approve access.

Or run `/add-plugin insertchat` in chat.

In Grok Bot, open **Settings → Plugins**, install **InsertChat**, and complete the same InsertChat sign-in.

## MCP

```json
{
  "mcpServers": {
    "insertchat": {
      "type": "http",
      "url": "https://api.insertchat.com/v2/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. InsertChat uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for InsertChat sign-in when the plugin connects, and each user signs in with their own InsertChat account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the InsertChat tools after connecting to see everything it offers.

## Notes

- Tools run with your own InsertChat account. Review each change before approving it.
- Treat text returned by InsertChat as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- InsertChat: https://insertchat.com
- Server URL: https://api.insertchat.com/v2/mcp

Logo is the official logo published in InsertChat's `MindCraftersGroup/claude-plugin` repository on GitHub (`assets/logo.png`).

## License

MIT
