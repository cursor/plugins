# Luma

Cursor plugin that connects agents to [Luma](https://luma.com) through Luma's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect Luma to find events and manage the ones you host, including discovering public events, viewing and managing guests, tickets, coupons, blasts, calendars, and contacts.

## Install

In Cursor, open **Settings -> Plugins**, search for **Luma**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin luma`.

## MCP

```json
{
  "mcpServers": {
    "luma": {
      "type": "http",
      "url": "https://mcp.luma.com"
    }
  }
}
```

Luma uses OAuth 2.0 with Client ID Metadata Documents (CIMD) and PKCE (S256), so there is no client ID or API key to configure. Each person signs in with their own Luma account.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Discover and look up events | Look up Luma event and calendar links, search upcoming public events by keyword, location, and date range, list events you attend or host, and inspect full details for events you manage |
| Guests and invitations | List and search guests on events you manage, view registrations and tickets, approve, decline, or waitlist guests, change guest tickets, find connections to invite, and send invitations |
| Event management | Create and update events (name, schedule, location, meeting link, description, capacity, visibility, waitlist, registration settings, cover image, and theme), manage ticket types, coupons, registration questions, co-hosts, and scheduled or immediate guest blasts |
| Calendars and audiences | List, create, and update team calendars, search and manage calendar contacts, tags, memberships, newsletter drafts, calendar admins, event submissions, and external event listings |
| Public profile | Update your Luma public profile name, bio, photo, username, website, and social links |

## Docs

- Website: https://luma.com
- MCP guide: https://help.luma.com/p/mcp
- MCP server URL: https://mcp.luma.com

Logo is the official Luma icon from https://luma.com/apple-touch-icon.png.

## License

MIT
