# OpenClips.ai

Cursor plugin that connects agents to [OpenClips](https://openclips.ai/mcp/cursor/) through the hosted [Model Context Protocol](https://modelcontextprotocol.io/) server (`https://mcp.openclips.ai`).

Generate AI videos, images, voice, music, and product ads across multiple models with OpenClips through one hosted OAuth MCP server with upfront Credit quotes before every paid render. Free to try with ⚡30 Credits on signup, with live per-render rates published at [openclips.ai/pricing.md](https://openclips.ai/pricing.md).

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **OpenClips.ai** and click Install.
3. Complete the OpenClips.ai OAuth sign-in prompt in your browser.

Or run `/add-plugin openclips`.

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

OpenClips MCP supports standard OAuth 2.1 with dynamic client registration (`https://mcp.openclips.ai/.well-known/oauth-protected-resource`), so there is no client ID or API key to configure.

## Capabilities

- **Live Model Catalog Discovery:** Query live video, image, audio, and 3D models, parameters, and current Credit rates dynamically.
- **Upfront Credit Quotes:** Inspect exact Credit costs before confirming any paid generation.
- **Multi-Model Generation & Templates:** Create launch-ready video ads, images, audio, and product clips under one shared Credit wallet.
- **Open-Source Companion Engine:** Pair with MIT-licensed [OpenClips Agent Skills](https://github.com/openclips/skills) for local planning, Style Packs, and Brand Memory.

## Docs

- Website & Cursor Guide: https://openclips.ai/mcp/cursor/
- Agent Skills & OSS Repo: https://openclips.ai/skills/ · https://github.com/openclips/skills
- Agent Setup Prompt: https://openclips.ai/agent-setup/prompt.md
- Live Pricing: https://openclips.ai/pricing.md
- Server URL: https://mcp.openclips.ai

## License

MIT
