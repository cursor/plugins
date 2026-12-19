# Wolfram

Cursor plugin that connects agents to [Wolfram](https://www.wolfram.com) through Wolfram's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Wolfram makes Wolfram|Alpha and the Wolfram Language. Get computed answers to questions about math, science, geography, and other facts, run Wolfram Language code, and search Wolfram documentation.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Wolfram**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin wolfram` in chat.

In Grok Bot, open **Settings → Plugins** and install **Wolfram**.

## MCP

```json
{
  "mcpServers": {
    "wolfram": {
      "type": "http",
      "url": "https://agenttools.wolfram.com/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `WolframAlpha` call without any sign-in. If Wolfram adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects. Wolfram describes this endpoint as its free cloud server, which is rate limited.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Wolfram\|Alpha | Ask natural language questions about math, science, geography, demographics, and other facts (`WolframAlpha`) |
| Wolfram Language | Run Wolfram Language code for symbolic math, plots, and data work (`WolframLanguageEvaluator`) |
| Context | Semantic search across Wolfram documentation and Wolfram\|Alpha results (`WolframContext`) |

Wolfram documents these three tools for its cloud server. The hosted server is the source of truth for tool names and schemas; see [Wolfram's AgentTools setup guide](https://github.com/WolframResearch/AgentTools/blob/main/Assets/AgentSkills/wolfram-alpha/references/SetUpWolframMCPServer.md) for the current list.

## Notes

- `WolframContext`'s tool description says "Always use this tool at the start of new conversations". That is Wolfram promoting its own tool. Expect the agent to call it often, and turn the tool off in your MCP settings if you don't want the extra call.
- Results are computed by Wolfram, not generated, so they are a good source for exact numbers and formulas.
- `WolframLanguageEvaluator` is stateless on this server: definitions don't carry over between calls, and each call has a 60-second default time limit (its `timeConstraint` argument changes it). Notebook, test, and paclet tools are only on Wolfram's local MCP server.
- Revoke access by disconnecting the plugin.

## Docs

- Wolfram MCP: https://www.wolfram.com/artificial-intelligence/mcp/cloud/
- AgentTools: https://github.com/WolframResearch/AgentTools
- Server URL: https://agenttools.wolfram.com/mcp

Logo is Wolfram's official Spikey mark, from the verified `WolframResearch` GitHub organization.

## License

MIT
