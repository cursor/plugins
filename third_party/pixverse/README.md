# PixVerse

Cursor plugin that connects agents to [PixVerse](https://app.pixverse.ai), the AI video and image studio, through PixVerse's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Generate and edit images and video clips from prompts and references; generate speech and music; browse PixVerse templates and effects and generate from them; import your own media; follow generation progress and get download links; finish existing footage in one timeline with trims, audio, and timed subtitles; and check the account, credits, and team workspace for the signed-in PixVerse user.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **PixVerse**.
3. Click **Install**, then complete the PixVerse sign-in prompt and approve access.

Or run `/add-plugin pixverse` in chat.

In Grok Bot, open **Settings → Plugins**, install **PixVerse**, and complete the same PixVerse sign-in.

## MCP

```json
{
  "mcpServers": {
    "pixverse": {
      "type": "http",
      "url": "https://mcp.pixverse.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with dynamic client registration through PixVerse sign-in. Cursor prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own PixVerse account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a [PixVerse account](https://app.pixverse.ai) to generate media. Generation uses credits from your PixVerse account, and model and feature access depend on your subscription; see [PixVerse subscription plans](https://app.pixverse.ai/subscribe).

## What agents can do

| Area | Capabilities |
| --- | --- |
| Account and workspace | Read your identity, membership, and credit balance; list team workspaces and switch to one you name |
| Images | Create or edit images from prompts and references, such as product photos, character references, and visual concepts |
| Video | Generate clips from text or images, with reference, transition, and transformation modes |
| Voice and music | Generate speech from text with a chosen voice and language, and create music from a prompt, using the available audio catalog |
| Templates and effects | Browse PixVerse templates, read their required inputs and example slots, and generate images or videos from them |
| Media import | Import authorized media from a URL or an attachment and wait until it is ready |
| Status and delivery | Check generation status, show result cards, and get temporary download links for finished media |
| Video editing | Finish existing footage in one timeline (trim, sequence, mix audio, burn in supplied timed subtitles), with preview, status, and cancel |
| Cloud media sandbox | Where the connection offers it, run post-production in a paid sandbox session, deliver the files, and save projects for later edits |

PixVerse describes its tools by role rather than by exact name. The hosted server is the source of truth for tool names and schemas; see [PixVerse's agent plugin repository](https://github.com/PixVerseAI/agent-plugin) for the current list. Ask for your PixVerse account and credit balance as a read-only smoke test after connecting.

## Notes

- Generation spends credits. The agent should read your account before each paid batch and stop on an unknown balance or membership. Paid membership alone does not guarantee access to every model.
- Generation is asynchronous. If a wait times out or a preview or download link fails, ask the agent to check the existing task; it should not submit a new, paid generation to fix a display problem.
- Video editing is charged separately from generating the source media. Cloud sandbox sessions are also charged, including idle time (currently 1 credit per started two minutes, up to 5 credits for a ten-minute session).
- Switching the team workspace changes the selection shared across your PixVerse chats, web app, and CLI.
- Download links are temporary; ask for a fresh one instead of regenerating.
- Keep one active PixVerse MCP connection per assistant to avoid duplicate tools.
- Revoke access by disconnecting the plugin.

## Docs

- PixVerse agent plugin: https://github.com/PixVerseAI/agent-plugin
- PixVerse documentation: https://docs.pixverse.ai/PixVerse-Official-Guides-6e66b59c781746839f76ad84ef6ddf82
- PixVerse subscription plans: https://app.pixverse.ai/subscribe
- Server URL: https://mcp.pixverse.ai/mcp

Logo is the official logo published in PixVerse's `PixVerseAI/agent-plugin` repository on GitHub (`assets/logo.png`).

## License

MIT
