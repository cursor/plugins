# AssignPoint

Cursor plugin that connects agents to [AssignPoint](https://www.assignpoint.com) through AssignPoint's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

AssignPoint helps owners and admins of shift-based teams keep track of jobs, staff and hours. Ask which jobs are coming up, look up a job's location, dates and roles, check staff names and timesheet hours, and set up draft jobs, roles and clients. New jobs are saved as drafts and never offered to staff; cancelling a job or inviting more than five people needs confirmation. Pay rates, phone numbers and home addresses are never shown. Sign-in is OAuth in the browser; only organisation owners and admins can connect.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **AssignPoint**.
3. Click **Install**, then complete the AssignPoint sign-in prompt.

Or run `/add-plugin assignpoint` in chat.

## MCP

```json
{
  "mcpServers": {
    "assignpoint": {
      "type": "http",
      "url": "https://app.assignpoint.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through AssignPoint sign-in at `app.assignpoint.com`. AssignPoint supports dynamic client registration, so there is no client ID or API key to configure. Each organisation owner or admin signs in with their own AssignPoint account.

## What agents can do

| Category | Tools |
| --- | --- |
| Jobs & Roles | `list_jobs`, `get_job`, `create_job`, `cancel_job`, `list_roles`, `create_role`, `update_role` |
| Staff, Clients & Timesheets | `list_staff`, `invite_staff`, `list_clients`, `create_client`, `list_timesheets` |
| Organisations | `list_organisations`, `get_organisation`, `update_organisation_settings` |

## Docs

- Website: https://www.assignpoint.com
- Server URL: https://app.assignpoint.com/mcp

Logo is the AssignPoint logo from the vendor's plugin submission.

## License

MIT
