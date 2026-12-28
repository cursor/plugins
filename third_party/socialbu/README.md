# SocialBu

Cursor plugin that connects agents to [SocialBu](https://socialbu.com) through SocialBu's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Work with your connected social accounts, posts, publishing queues, inbox, analytics, automations, curated content, media, and social listening from chat.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **SocialBu**.
3. Click **Install**, then complete the SocialBu sign-in prompt.

Or run `/add-plugin socialbu` in chat.

## MCP

```json
{
  "mcpServers": {
    "socialbu": {
      "type": "http",
      "url": "https://socialbu.com/mcp"
    }
  }
}
```

Auth is OAuth. Cursor opens SocialBu in the browser when the plugin connects, and you sign in and approve access there. There is no client ID or API key to configure, and you should never paste a SocialBu password or API token into a prompt. Each user signs in with their own SocialBu account.

## Before you connect

You need a SocialBu account ([sign up](https://socialbu.com)) with at least one connected social account. The Free plan includes basic MCP access (connect accounts and create drafts or posts within Free limits). [Paid plans](https://socialbu.com/pricing) add monthly MCP credits and more features. Available operations depend on your plan, permissions, teams, connected networks, and account types.

## What agents can do

On the accounts you connect, the hosted server can:

- Inspect connected accounts, teams, posts, queues, analytics, and listening results
- Create drafts, schedule posts, update posts, and request publication
- Send inbox replies, direct messages, and comments where the network allows it
- Delete posts, queue items, comments (where the network allows), listening data, and a connected account
- Hide or restore comments, and archive or restore saved listening items
- Work with custom publishing queues, media uploads, and automations (new automations start off)
- Create a workspace, move an account you own into it, and assign an inbox conversation to a teammate who already has inbox access

No tool takes a payment or changes a subscription or a teammate's role. Some lookups and video briefs spend plan credits. Connecting a new social account only returns a link you finish in the browser. The server cannot invite or remove team members.

The hosted runtime is the source of truth for tool names and schemas.

## Notes

- **Publishing is live to real social accounts.** Publishing, replying, and deleting act on your connected networks, and deletes cannot be undone. Confirm the account, text, and time before letting the agent publish or schedule, and leave Cursor's tool-approval prompts on for write tools.
- Save a post as a draft when you want to review it in SocialBu before it is scheduled.

## Docs

- MCP setup page: https://socialbu.com/mcp-server
- Help center: https://help.socialbu.com/
- Agent instructions and client manifests: https://github.com/socialbu/socialbu-agent
- Server URL: https://socialbu.com/mcp

Logo is SocialBu's official app icon.

## License

MIT
