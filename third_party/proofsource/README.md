# Proofsource

Cursor plugin that connects agents to [Proofsource](https://proofsource.co) through Proofsource's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Proofsource shows how AI answer engines (ChatGPT, Claude, Perplexity, Google AI Overviews and more) answer your buyers' questions: whether they name your brand, which competitors they recommend instead, which sources they cite, and whether the fixes you ship move those numbers. Ask in plain words from Grok or Cursor and get the answer with proof: every rate carries its sample size and links to the answers behind it.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Proofsource**.
3. Click **Install**, then complete the Proofsource sign-in prompt.

Or run `/add-plugin proofsource` in chat.

## MCP

```json
{
  "mcpServers": {
    "proofsource": {
      "type": "http",
      "url": "https://app.proofsource.co/v1/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Proofsource sign-in at `app.proofsource.co`. Proofsource supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Proofsource account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `list_brands`, `list_topics`, `get_visibility`, `get_competitors`, `get_citations`, `get_changes`, `list_fix_opportunities`, `get_fix_verification`, `get_loop`, `create_prompt`, `mark_fix_shipped`, `add_brand`, `get_scan_status`, `get_report_link`, `see_example` |

## Docs

- Website: https://proofsource.co
- Server URL: https://app.proofsource.co/v1/mcp

Logo is the Proofsource logo from the vendor's plugin submission.

## License

MIT
