# Lightreel

Cursor plugin that connects agents to [Lightreel](https://lightreel.ai) through Lightreel's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Lightreel is your 24/7 marketing intern. It researches TikTok, Instagram, and Meta ads to help you find influencers and micro-creators, develop viral strategies, discover winning ad formats, and explore content. Ask things like "Find 5 US TikTok creators reviewing budgeting apps for college students" or "Find 5 Meta ads from Duolingo or Babbel and summarize their hooks and formats."

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Lightreel**.
3. Click **Install**, then complete the Lightreel sign-in prompt.

Or run `/add-plugin lightreel` in chat.

## MCP

```json
{
  "mcpServers": {
    "lightreel": {
      "type": "http",
      "url": "https://api.lightreel.ai/mcp"
    }
  }
}
```

Lightreel uses OAuth with Client ID Metadata Document (CIMD) support, so there is no client ID or API key to configure. Each person signs in with their own Lightreel account.

## What agents can do

| Category | Tools |
| --- | --- |
| Marketing Research & Conversations | `ask_lightreel`, `get_conversation`, `list_conversations` |

## Docs

- Website: https://lightreel.ai
- Server URL: https://api.lightreel.ai/mcp

Logo is the Lightreel logo from the vendor's plugin submission.

## License

MIT
