# Twinkle AI

Cursor plugin that connects agents to [Twinkle AI](https://hub.twinkleai.tw) through Twinkle AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Twinkle Hub makes official government open data queryable by AI. One MCP endpoint covers 28 countries and regions and 1,100,000+ datasets, including legislation, court rulings, parliamentary records, procurement, SEC filings, and real-estate registries across the US, UK, Taiwan, Hong Kong, South Korea, Japan, and Singapore. Every result states its source, licence, and date range held; data refreshes daily behind automated quality gates. Uses include legal research, policy analysis, procurement, and fact-checking.

## Install

Open Cursor Settings -> Plugins, search for **Twinkle AI**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin twinkle-ai
```

## MCP

```json
{
  "mcpServers": {
    "twinkle-ai": {
      "type": "http",
      "url": "https://api.twinkleai.tw/mcp/"
    }
  }
}
```

Twinkle AI requires OAuth sign-in with a Twinkle Hub account.

## What agents can do

| Tool | Description |
| --- | --- |
| `discover_tools` | Find the right open data tool by describing what you need, optionally by country. |
| `inspect_tool` | See the inputs and usage policy for a tool. |
| `execute_tool` | Run a tool to query official government data. |
| `feedback` | Send feedback, bug reports, or data requests to the Twinkle AI team after you approve the draft. |

## Docs

- Website: https://hub.twinkleai.tw
- MCP server: https://api.twinkleai.tw/mcp/

Logo is the Twinkle AI logo provided by Twinkle AI.

## License

MIT
