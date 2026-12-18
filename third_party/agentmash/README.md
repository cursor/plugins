# AgentMash

Cursor plugin that connects agents to [AgentMash](https://agentmash.ai) through AgentMash's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

AgentMash lets a person search the posts they saved on X, LinkedIn, Instagram, Reddit, YouTube, and Facebook. The remote MCP server is https://agentmash.ai/mcp. Sign-in is OAuth (scope saves:read) or an AgentMash API key. Every tool is read-only: search and read that person's saves, and never post, edit, or delete. Support: hello@agentmash.ai

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **AgentMash**.
3. Click **Install**, then complete the AgentMash sign-in prompt.

Or run `/add-plugin agentmash` in chat.

## MCP

```json
{
  "mcpServers": {
    "agentmash": {
      "type": "http",
      "url": "https://agentmash.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through AgentMash sign-in at `agentmash.ai`. AgentMash supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own AgentMash account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `search_saves`, `get_save`, `recent_saves`, `list_sources`, `list_collections`, `get_collection_saves` |

## Docs

- Website: https://agentmash.ai
- Server URL: https://agentmash.ai/mcp

Logo is the AgentMash logo from the vendor's plugin submission.

## License

MIT
