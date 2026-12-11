# Zebracat

Cursor plugin that connects agents to [Zebracat](https://www.zebracat.ai/mcp) through Zebracat's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create, automate and publish AI videos from your chat: turn an idea, a script, product photos or a blog post into a finished video with AI visuals, voiceover, music and captions. The agent plans the video first and shows its exact price; nothing is generated until you approve.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Zebracat**.
3. Click **Install**, then complete the Zebracat sign-in prompt.

Or run `/add-plugin zebracat` in chat.

## MCP

```json
{
  "mcpServers": {
    "zebracat": {
      "type": "http",
      "url": "https://mcp.zebracat.ai/mcp"
    }
  }
}
```

Cursor prompts for Zebracat sign-in (OAuth) when the plugin connects.

## Before you connect

You need a Zebracat account. Planning a video and checking its price are free; generating a video uses your Zebracat plan or credits.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Video | Plan and make short videos from an idea, a script, a link or photos, with voiceover, music and captions |
| Edit | Edit a finished video, add captions, reframe it or cut highlight clips |
| Translate | Translate and dub finished videos |
| Media | Generate one-off images, short clips, music and sound effects |
| Workflows | Make videos on a schedule and post them to connected social accounts |
| Account | Check your plan, credits and videos left |

The hosted server is the source of truth for tool names and schemas.

## Docs

- Zebracat MCP: https://www.zebracat.ai/mcp
- Server URL: https://mcp.zebracat.ai/mcp
- Agent skills (optional, for Cursor, Claude Code, Codex and Gemini CLI): https://github.com/zebracatai/skills

## License

MIT
