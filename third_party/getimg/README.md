# getimg.ai

Cursor plugin that connects agents to [getimg.ai](https://getimg.ai) through getimg.ai's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

getimg.ai is an app for AI images, video, and audio. Its MCP server lets the agent generate and edit images, make videos, and create music, speech, and sound effects with your getimg.ai account, using its credits and saving results to its library.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **getimg.ai**.
3. Click **Install**, then sign in with your own getimg.ai account and approve access.

Or run `/add-plugin getimg` in chat.

In Grok Bot, open **Settings → Plugins**, install **getimg.ai**, and complete the same getimg.ai sign-in.

## MCP

```json
{
  "mcpServers": {
    "getimg": {
      "type": "http",
      "url": "https://getimg.ai/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. getimg.ai uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for getimg.ai sign-in when the plugin connects, and each user signs in with their own getimg.ai account. On the approval screen you pick a team. Generations bill to that team's credits and land in its library; to switch teams, disconnect and connect again.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

MCP generations use the same paid credits as the getimg.ai app. getimg.ai lists no free plan.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Images | Generate images from text or reference images, edit them, upscale, relight, and remove backgrounds |
| Video | Make videos from text or from first and last frames, with native sound |
| Audio | Create music, speech, and sound effects |
| Library | Reuse past results from your getimg.ai library |

These areas come from getimg.ai's [MCP page](https://getimg.ai/mcp) and setup guide. The hosted server listed 35 tools when this plugin was added.

## Notes

- Every generation spends your team's getimg.ai credits, so check before running a large batch. Video and audio jobs take longer than images.
- getimg.ai picks the model unless you name one. Reference clips and audio guidance only work on models that support them.
- Links shared in chat expire after 24 hours. The files stay in your getimg.ai library.
- Revoke access by disconnecting the plugin.

## Docs

- getimg.ai MCP: https://getimg.ai/mcp
- Guide to the getimg.ai MCP server: https://getimg.ai/guides/guide-to-getimg-ai-mcp-server
- getimg.ai developers: https://getimg.ai/developers
- Server URL: https://getimg.ai/mcp

Logo is getimg.ai's official mark, from the `getimg-ai` GitHub organization avatar (the publisher of getimg.ai's official SDKs), converted to PNG at 256×256.

## License

MIT
