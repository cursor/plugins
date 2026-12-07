# Sndwich

Cursor plugin that connects agents to [Sndwich](https://sndwich.app) through Sndwich's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

See your connected social accounts and the persona each one writes as, turn an idea into a finished post in that persona's voice, plan a week of posts, save drafts, schedule or publish, attach your own media, and check how recent posts did — all from chat.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Sndwich**.
3. Click **Install**, then complete the Sndwich sign-in prompt.

Or run `/add-plugin sndwich` in chat.

## MCP

```json
{
  "mcpServers": {
    "sndwich": {
      "type": "http",
      "url": "https://sndwich.app/api/mcp"
    }
  }
}
```

Auth is OAuth. Cursor prompts for Sndwich sign-in when the plugin connects — there is no client ID or API key to configure. Each user signs in with their own Sndwich account and approves access on a consent screen. Clients without OAuth can instead send a personal key from Sndwich → Settings → AI assistants as `Authorization: Bearer <key>`.

## Before you connect

You need a Sndwich account ([sign up](https://sndwich.app)) with at least one connected social account (X, Instagram, Telegram, Threads, or Facebook). Writing posts in a persona's voice uses your plan's AI allowance. Rate limits: 10 writes and 20 saves a minute.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Accounts | `list_accounts` lists connected social accounts and the persona each one writes as; `list_personas` lists the voices posts can be written in |
| Writing | `write_post` rewrites an idea as a finished post in a persona's voice, shaped for X, Instagram, or Telegram, and saves nothing; `plan_week` drafts a week of posts for an account, each with a suggested time, and saves nothing |
| Posts | `create_post` saves a draft by default and schedules or publishes only when asked — on X also as a thread or an X Article; `create_posts` saves up to 14 posts at once; `list_scheduled_posts` shows scheduled and recent posts with status, link, and error |
| Changes | `reschedule_post` moves a post that hasn't gone out; `cancel_post` cancels a draft or scheduled post that hasn't gone out |
| Media | `list_media` lists your recent images and videos; `upload_media` copies one in from a public https link so it can be attached via `media_ids` |
| Results | `get_results` returns views, likes, reposts, and replies for recent posts, best first |

The hosted runtime is the source of truth for tool names and schemas.

## Notes

- **Publishing is live to real social accounts.** `create_post` / `create_posts` with `mode: "now"` publish immediately and `mode: "schedule"` publishes at the given time. Confirm the account, text, and time before letting the agent publish or schedule, and leave Cursor's tool-approval prompts on for write tools.
- Posts are saved as drafts unless you ask to schedule or publish.
- The server can't see passwords, session cookies, social network tokens, or billing, and can't edit or delete posts that are already published.
- Disconnect any time in Sndwich → Settings → AI assistants; access ends at once.

## Docs

- MCP guide: https://sndwich.app/mcp
- Privacy policy: https://sndwich.app/privacy
- Server URL: https://sndwich.app/api/mcp
- Official MCP Registry: `app.sndwich/sndwich`

Logo is Sndwich's official mark.

## License

MIT
