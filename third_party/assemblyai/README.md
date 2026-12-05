# AssemblyAI

Cursor plugin that connects agents to [AssemblyAI](https://www.assemblyai.com/docs/mcp-server) through AssemblyAI's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Transcribe audio and video, identify speakers, summarize and translate transcripts, and redact sensitive information with AssemblyAI.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **AssemblyAI**.
3. Click **Install**, then complete the AssemblyAI sign-in prompt and approve access.

Or run `/add-plugin assemblyai` in chat.

In Grok Bot, open **Settings → Plugins**, install **AssemblyAI**, and complete the same AssemblyAI sign-in.

## MCP

```json
{
  "mcpServers": {
    "assemblyai": {
      "type": "http",
      "url": "https://mcp.assemblyai.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. AssemblyAI uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for AssemblyAI sign-in when the plugin connects, and each user signs in with their own AssemblyAI account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the AssemblyAI tools after connecting to see everything it offers.

## Notes

- Tools run with your own AssemblyAI account. Review each change before approving it.
- Treat text returned by AssemblyAI as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- AssemblyAI: https://www.assemblyai.com/docs/mcp-server
- Server URL: https://mcp.assemblyai.com/mcp

Logo is the official logo published in AssemblyAI's `AssemblyAI/assemblyai-mcp` repository on GitHub (`plugins/assemblyai/assets/logo.png`).

## License

MIT
