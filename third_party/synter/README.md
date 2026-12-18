# Synter

Cursor plugin that connects agents to [Synter](https://synterai.com) through Synter's hosted read-only [Model Context Protocol](https://modelcontextprotocol.io/) server.

Free, read-only Synter MCP plugin. Review ad performance and account health across 30+ ad platforms over OAuth. No create, update, launch, or spend tools in this listing.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Synter** and click Install.
3. Complete the Synter sign-in prompt.

Or run `/add-plugin synter`.

## MCP

```json
{
  "mcpServers": {
    "synter": {
      "type": "http",
      "url": "https://mcp.synterai.com/mcp/directory"
    }
  }
}
```

Synter supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Synter account.

## What agents can do

Every tool the server exposes is marked read-only. It requests only the `tools:read` scope, so it cannot create, update, launch, or spend anything. Use it to review ad performance and account health across 30+ ad platforms.

## Links

- Website: https://synterai.com
- Synter's own plugin repository: https://github.com/Synter-Media-AI/plugin
