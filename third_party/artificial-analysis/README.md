# Artificial Analysis

Cursor plugin that connects agents to [Artificial Analysis](https://artificialanalysis.ai) through Artificial Analysis's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Independent benchmarks for models and API providers: intelligence, price, speed, and latency for language models, plus arena rankings for image, video, speech, and music models.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Artificial Analysis**.
3. Click **Install**, then complete the Artificial Analysis sign-in prompt and approve access.

Or run `/add-plugin artificial-analysis` in chat.

In Grok Bot, open **Settings → Plugins**, install **Artificial Analysis**, and complete the same Artificial Analysis sign-in.

## MCP

```json
{
  "mcpServers": {
    "artificial-analysis": {
      "type": "http",
      "url": "https://mcp.artificialanalysis.ai/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Artificial Analysis uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Artificial Analysis sign-in when the plugin connects, and each user signs in with their own Artificial Analysis account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Artificial Analysis tools after connecting to see everything it offers.

## Notes

- Tools run with your own Artificial Analysis account. Review each change before approving it.
- Treat text returned by Artificial Analysis as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Artificial Analysis: https://artificialanalysis.ai
- Server URL: https://mcp.artificialanalysis.ai/mcp

Logo is the official logo published in Artificial Analysis's `ArtificialAnalysis/artificial-analysis-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
