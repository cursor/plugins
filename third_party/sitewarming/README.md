# SiteWarming

Cursor plugin that connects agents to [SiteWarming](https://www.sitewarming.com) through SiteWarming's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

SiteWarming turns parked domains into live, content-rich sites. Manage your portfolio in plain language: domain reports, warming status, guided launches, tracked domains and DNS setup.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **SiteWarming**.
3. Click **Install**, then complete the SiteWarming sign-in prompt.

Or run `/add-plugin sitewarming` in chat.

## MCP

```json
{
  "mcpServers": {
    "sitewarming": {
      "type": "http",
      "url": "https://mcp.sitewarming.com"
    }
  }
}
```

Auth is OAuth with PKCE through SiteWarming sign-in at `mcp.sitewarming.com`. SiteWarming supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own SiteWarming account.

## What agents can do

| Category | Tools |
| --- | --- |
| Domains and reports | `list_domains`, `get_domain_report`, `get_warming_status`, `get_portfolio_summary`, `update_domain`, `bulk_update_domains`, `delete_domain`, `search`, `fetch` |
| Launches | `prepare_domain_launch`, `launch_domain`, `prepare_bulk_launch`, `bulk_launch_domains`, `check_launch_status` |
| Domain briefs | `get_domain_interview_questions`, `save_domain_interview`, `get_domain_interview_status`, `draft_domain_content`, `draft_brief_section`, `assemble_domain_brief`, `submit_domain_brief` |
| Tracked domains and DNS | `add_tracked_domain`, `bulk_add_tracked_domains`, `convert_to_tracked`, `check_tracked_verification`, `detect_dns_integration`, `configure_dns` |

## Docs

- Website: https://www.sitewarming.com
- Server URL: https://mcp.sitewarming.com

Logo is the SiteWarming logo from the vendor's plugin submission.

## License

MIT
