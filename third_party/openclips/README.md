# OpenClips.ai

Cursor plugin that connects agents to [OpenClips](https://openclips.ai) through OpenClips' hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make AI videos and images from a prompt or a photo, check what a generation would cost, and open what you made before. Needs an OpenClips account, and generating costs credits.

## Install

Open Cursor Settings -> Plugins, search for **OpenClips.ai**, and click **Install**. Or run:

```
/add-plugin openclips
```

## MCP

```json
{
  "mcpServers": {
    "openclips": {
      "type": "http",
      "url": "https://mcp.openclips.ai"
    }
  }
}
```

OpenClips uses OAuth. Sign in with your OpenClips account in the browser when Cursor asks. There is no API key or client ID to set up.

## Docs

- Tools: https://openclips.ai/mcp
- Cursor guide: https://openclips.ai/mcp/cursor
- Prices: https://openclips.ai/pricing
- MCP server: https://mcp.openclips.ai

## License

MIT
