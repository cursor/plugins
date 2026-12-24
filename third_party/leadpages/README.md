# Leadpages

Cursor plugin that connects agents to [Leadpages](https://www.leadpages.com) through Leadpages' official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Leadpages is a landing page and website builder for small businesses. Its MCP server lets the agent create, edit, and publish landing pages, sites, blogs, and ad campaigns in the signed-in Leadpages account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Leadpages**.
3. Click **Install**, then sign in with your own Leadpages account and approve access.

Or run `/add-plugin leadpages` in chat.

In Grok Bot, open **Settings → Plugins**, install **Leadpages**, and complete the same Leadpages sign-in.

## MCP

```json
{
  "mcpServers": {
    "leadpages": {
      "type": "http",
      "url": "https://mcp.leadpages.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Leadpages uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Leadpages sign-in when the plugin connects, and each user signs in with their own Leadpages account. The server asks for read and write access to pages, sites, blogs, and ads.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

Leadpages includes MCP access on every plan, including the free trial.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Pages | Create landing pages, edit their content, and publish them |
| Sites | Build and manage multi-page sites |
| Blogs | Write, edit, and publish blog posts |
| Ads | Create and manage ad campaigns |
| Assets and brand kit | Upload images and other assets, and work with your brand kit |

These areas come from Leadpages' MCP docs and the access scopes the server publishes. The hosted server listed 97 tools when this plugin was added.

## Notes

- Publishing puts a page, site, or blog post live on your domain for anyone to see. Review the content before approving a publish.
- Leadpages also runs HTMLPub (`https://mcp.htmlpub.com/mcp`), a separate server for publishing HTML pages. It is not part of this plugin.
- Revoke access by disconnecting the plugin.

## Docs

- Leadpages MCP: https://leadpages.com/developers/mcp
- Leadpages developer docs: https://leadpages.com/developers/docs
- Server URL: https://mcp.leadpages.com/mcp

Logo is Leadpages' official mark, from the `LeadPages` GitHub organization avatar, converted to PNG at 256×256.

## License

MIT
