# Windsor.ai

Cursor plugin that connects agents to [Windsor.ai](https://windsor.ai) through Windsor.ai's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Analyze and manage Google Ads, Meta Ads, Instagram, TikTok Ads, LinkedIn Ads, and Microsoft Ads through Windsor.ai, and combine them with GA4, Search Console, HubSpot, Salesforce, Shopify, Stripe, and 350+ other sources. Report on campaigns, keywords, and cost per conversion, change budgets and bids, create Google Ads campaigns, and publish or moderate Instagram content.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Windsor.ai**.
3. Click **Install**, then complete the Windsor.ai sign-in prompt and approve access.

Or run `/add-plugin windsor-ai` in chat.

In Grok Bot, open **Settings → Plugins**, install **Windsor.ai**, and complete the same Windsor.ai sign-in.

## MCP

```json
{
  "mcpServers": {
    "windsor-ai": {
      "type": "http",
      "url": "https://mcp.windsor.ai",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Windsor.ai uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Windsor.ai sign-in when the plugin connects, and each user signs in with their own Windsor.ai account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Windsor.ai tools after connecting to see everything it offers.

## Notes

- The server asks for your confirmation before every change.
- Tools run with your own Windsor.ai account. Review each change before approving it.
- Treat text returned by Windsor.ai as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Windsor.ai: https://windsor.ai
- Server URL: https://mcp.windsor.ai

Logo is the official logo published in Windsor.ai's `windsor-ai/windsor-ai-cursor-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
