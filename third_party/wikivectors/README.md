# WikiVectors

Cursor plugin that connects agents to [WikiVectors](https://wikivectors.com) through WikiVectors' hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search, cite, and fact-check against current English Wikipedia (updated within the hour) with exact revision permalinks, infobox facts, wikitables, and CC BY-SA 4.0 attribution.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **WikiVectors**.
3. Click **Install**, then complete the WikiVectors email sign-in prompt (1,000 free searches/month, no credit card).

Or run `/add-plugin wikivectors` in chat.

## MCP

```json
{
  "mcpServers": {
    "wikivectors": {
      "type": "http",
      "url": "https://wikivectors.com/mcp/connect"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE and Dynamic Client Registration through WikiVectors sign-in at `wikivectors.com`. There is no client ID or API key to configure; each person signs in with their own WikiVectors account.

## What agents can do

| Category | Tools |
| --- | --- |
| Search & answers | `search_wikipedia`, `answer_question` (short cited answers or batch fact-checks of up to 10 typed claims) |
| Pages & structured data | `get_pages`, `get_page_facts`, `get_page_tables` |
| Discovery & disambiguation | `identify`, `find_titles`, `find_similar` |
| Live Wikipedia changes | `changes_since`, `watch_page` |
| Account | `get_key` |

## Docs

- Website: https://wikivectors.com
- Documentation: https://wikivectors.com/docs/mcp#cursor-plugin
- Standalone plugin repo (with optional citation rules, Agent Skill, and slash commands): https://github.com/wikivectors/wikivectors-cursor-plugin
- Official MCP Registry: `com.wikivectors/search`
- Server URL: https://wikivectors.com/mcp/connect

Logo is the official WikiVectors mark from `wikivectors/wikivectors-cursor-plugin`.

## License

MIT. Wikipedia text returned by the API is licensed under CC BY-SA 4.0.
