# reap

Cursor plugin that connects agents to [reap](https://reap.video) through reap's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

reap turns long videos such as podcasts, interviews, and webinars into short clips for social media, with animated captions, speaker reframing, and AI dubbing. Its MCP server lets the agent run that work from chat and schedule or publish the results to your connected social accounts.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **reap**.
3. Click **Install**, then sign in with your own reap account and approve access.

Or run `/add-plugin reap` in chat.

In Grok Bot, open **Settings → Plugins**, install **reap**, and complete the same reap sign-in.

## MCP

```json
{
  "mcpServers": {
    "reap": {
      "type": "http",
      "url": "https://mcp.reap.video/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. reap uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for reap sign-in when the plugin connects, and each user signs in with their own reap account. On the consent page you sign in to reap, pick a workspace, and authorize the connection.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Clipping | Find the strongest moments in a long video or a YouTube link and cut them into short clips |
| Captions | Add animated captions in 98+ languages |
| Reframing | Reframe clips to 9:16, 1:1, 4:5, or 16:9, keeping the speaker in frame |
| Dubbing | Dub videos into 80+ languages |
| Publishing | Schedule and publish clips to TikTok, YouTube, Instagram, and LinkedIn |
| Jobs | Check processing status and get the finished clips |

This list comes from reap's MCP docs and product pages. The hosted server listed 44 tools when this plugin was added.

## Notes

- Clipping, captions, reframing, and dubbing draw on your reap plan's processing credits.
- Publishing and scheduling post clips publicly to your connected social accounts. Check the clip, caption, account, and time before approving.
- Revoke access by disconnecting the plugin.

## Docs

- reap MCP: https://docs.reap.video/mcp
- reap API reference: https://docs.reap.video/api-reference
- reap pricing: https://reap.video/pricing
- Server URL: https://mcp.reap.video/mcp

Logo is reap's official mark, from the `reapai` GitHub organization avatar, resized to 256×256.

## License

MIT
