# RedirHub

Cursor plugin that connects agents to [RedirHub](https://www.redirhub.com/mcp), the redirect and branded link platform, through RedirHub's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create domain redirects, branded short links, and dynamic QR codes; import whole website migrations; list, count, update, and delete links, with bulk changes previewed first; read a link's change history and QR code; connect custom domains and check their DNS; read click stats and raw access logs; and manage workspace settings, members, and your account profile.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **RedirHub**.
3. Click **Install**, then complete the RedirHub sign-in prompt and approve access.

Or run `/add-plugin redirhub` in chat.

In Grok Bot, open **Settings → Plugins**, install **RedirHub**, and complete the same RedirHub sign-in.

## MCP

```json
{
  "mcpServers": {
    "redirhub": {
      "type": "http",
      "url": "https://mcp.redirhub.com",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through RedirHub sign-in at `account.redirhub.com`, with dynamic client registration and PKCE, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for RedirHub sign-in when the plugin connects, and each user signs in with their own RedirHub account. Access tokens last an hour and refresh tokens 30 days.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a RedirHub account; the MCP server works on all plans, including Free. When you sign in you pick one workspace for the connection and choose what it may do. Reading is always granted. Creating and editing links (on by default), deleting links, and adding or changing domains need the editor role or higher; managing members and workspace settings needs manager or owner. The agent only sees the tools it was granted; to grant more, disconnect and connect again.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Links | `list-links`, `get-link`, `count-links`, `get-link-history`, `get-qr-code`, `get-link-options` | `create-branded-link`, `create-qr-code`, `create-redirect`, `update-link`, `delete-link`, `bulk-update-links`, `bulk-delete-links`, `bulk-import` |
| Domains | `list-hosts`, `get-host`, `check-host-dns` | `connect-host`, `update-host`, `refresh-host` |
| Statistics | `get-stats`, `get-access-logs` | None |
| Workspace & members | `get-workspace`, `list-members` | `update-workspace`, `add-member`, `update-member`, `remove-member` |
| Account | `get-account` | `update-account` |

RedirHub listed 30 tools at the time of writing. Tool names from before version 1.1, with a `-tool` suffix, keep working. The hosted server is the source of truth for tool names and schemas; see [RedirHub's MCP server repository](https://github.com/redirhub/mcp-server) for the current list. Call `get-workspace` as a read-only smoke test after connecting; it returns the workspace's plan, limits, and usage.

## Notes

- `bulk-update-links`, `bulk-delete-links`, and `bulk-import` only preview by default. The preview returns the affected count, sample URLs, and a `confirmation_token`; the change applies only when the agent calls again with the same arguments, `dry_run: false`, and that token. Review the count before approving.
- `delete-link` and `bulk-delete-links` cannot be undone; a deleted link loses its change history too.
- `bulk-import` takes up to about 5,000 rows per call and counts against the plan's link limit. `mode: "create"` skips source URLs that already exist; `mode: "upsert"` replaces them.
- Links made here follow the same validation, plan features, and limits as the dashboard. `get-link-history` needs the audit log feature (Pro plans and up).
- Click stats reach back 90 days (180 on plans with more analytics history). Breakdowns and `get-access-logs` cover the last 14 days, with no limit on Enterprise.
- Redirects only work once the domain's DNS points at RedirHub. Use `check-host-dns` for the exact records to add, and `refresh-host` after changing them.
- Revoke access by disconnecting the plugin, or under **Account → AI assistants** in RedirHub. Links the agent made stay.

## Docs

- RedirHub MCP: https://www.redirhub.com/mcp
- RedirHub MCP server repository: https://github.com/redirhub/mcp-server
- RedirHub API reference: https://dev.redirhub.com
- Connected AI assistants: https://account.redirhub.com/mcp
- Server URL: https://mcp.redirhub.com

Logo is the official logo published in RedirHub's `redirhub/mcp-server` repository on GitHub (`assets/logo.svg`).

## License

MIT
