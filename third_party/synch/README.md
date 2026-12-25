# Synch

Cursor plugin that connects agents to [Synch](https://visibility.synchgtm.com) through Synch's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Synch AI Visibility Check: see how often ChatGPT, Claude, Gemini, Perplexity and Grok name your company when buyers ask about your category, who they name instead, and what to do about it.

## Install

In Cursor, open **Settings -> Plugins**, search for **Synch**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin synch`.

## MCP

```json
{
  "mcpServers": {
    "synch": {
      "type": "http",
      "url": "https://visibility.synchgtm.com/mcp"
    }
  }
}
```

Synch supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `visibility_snapshot` | Run an AI visibility snapshot across ChatGPT, Claude, Gemini, Perplexity and Grok |
| `visibility_recheck` | Re-run an AI visibility check and compare against previous snapshots |
| `buyer_questions` | Inspect buyer questions used to evaluate category visibility |
| `competitor_share` | Compare brand mention share against competitors across AI engines |
| `source_gaps` | Identify citation and source gaps affecting AI recommendations |
| `top_fixes` | Get prioritized recommendations to improve AI visibility |
| `book_walkthrough` | Submit a request to book a Synch walkthrough |

## Docs

- Website: https://visibility.synchgtm.com
- MCP Server URL: https://visibility.synchgtm.com/mcp

Logo is the Synch logo from the vendor's plugin submission.

## License

MIT
