# Fade by Wix

Cursor plugin that connects agents to [Fade](https://www.tryfade.ai), Wix's AI video-ad maker, through Fade's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Fade reads a brand's website, logos, product photos, and past ads into a Brand folder, builds a brand kit from them, remakes ads that already work, and plans new on-brand video ads. For each ad it shows a priced plan and then a storyboard, and waits for your approval before it renders the video.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Fade by Wix**.
3. Click **Install**, then complete the Fade sign-in prompt and sign in with your Wix account.

Or run `/add-plugin fade` in chat.

## MCP

```json
{
  "mcpServers": {
    "fade": {
      "type": "http",
      "url": "https://mcp.tryfade.ai/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) against Fade's own authorization server at `mcp.tryfade.ai`, which supports Dynamic Client Registration and Client ID Metadata Documents; the sign-in page is "Sign in to Fade" with **Continue with Wix**. Cursor registers itself and prompts for the Wix sign-in when the plugin connects, so there is no API key, token, or client ID to configure. Never paste a password, API key, or token into chat; the browser sign-in is the only way in. The connection runs as the Wix account that finished the sign-in.

## Before you connect

You need a Wix account; Fade's docs say any Wix account can sign in. Rendering videos spends the workspace's balance, which is topped up at [app.tryfade.ai](https://app.tryfade.ai). Fade estimates what an ad costs before paid work starts and, per its docs, never spends beyond the workspace's balance.

Everything the agent sends goes to Fade's server at `mcp.tryfade.ai`, run by Wix: your requests, the files you add to the Brand folder, and the websites you ask Fade to read. The plugin runs no local programs or hooks.

## What agents can do

| Area | Tools |
| --- | --- |
| Connection and workspace | `fade_whoami` (who is signed in and which workspace is active), `fade_workspace` (resolve or switch the active workspace), `fade_onboarding` (free guide that sets up a brand from workspace to approved brand kit, resuming from the first unfinished step) |
| Brand folder | `fade_brand` (brand facts, assets, and files that are read, pending, or unread), `fade_import` (add website, logo, product, and ad material to the Brand folder) |
| Ads | `fade_chat` (send a brief, with Brand context or a reference video link, to plan a new ad or a remake), `fade_status` and `fade_answer` (continue a session and answer Fade's questions), `fade_approve` (approve a specific plan at its quoted price) |
| Projects | `fade_projects` (list the workspace's projects and open one) |

Tool names above come from the skills and [llms.txt](https://mcp.tryfade.ai/llms.txt) that Fade publishes for its own plugin; the hosted server is the source of truth for the current names and schemas, and it returns its tool list only after sign-in. Call `fade_whoami` as a read-only smoke test after connecting.

## Notes

- A chat request does not authorize paid work. Fade returns a plan with a price; have the agent show it and call `fade_approve` only after you approve that specific plan and price. Source retrieval and analysis for remakes can also be priced and gated the same way.
- Fade keeps the `sessionId`, `projectId`, and `planId` it returns; retries should reuse them rather than start a new session or project.
- Fade's guidance is to use the facts and assets already in the Brand folder and not to invent claims, testimonials, or product details for an ad.
- For a remake, give the agent the reference video link or file (Instagram, LinkedIn, TikTok, X, and YouTube links are passed through to Fade as-is).
- Fade's upstream plugin ships six slash commands (onboarding, ad, remake, brand, projects, status). This plugin wraps the MCP server only; the same work is available by asking the agent in chat.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Fade: https://www.tryfade.ai
- Fade for agents (llms.txt): https://mcp.tryfade.ai/llms.txt
- Upstream plugin and support: https://github.com/wix-incubator/fade
- Privacy policy: https://www.tryfade.ai/privacy
- Terms of use: https://www.tryfade.ai/terms-of-use
- Server URL: https://mcp.tryfade.ai/mcp

Logo is Fade's official mark, the `logo.png` published in the `wix-incubator/fade` plugin repository.

## License

MIT
