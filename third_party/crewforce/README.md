# Crewforce

Cursor plugin that connects agents to [Crewforce](https://crewforce.app) through Crewforce's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Manage team leave, check who is off, track holiday allowances, review burnout risk, and approve time-off requests directly from Grok via Crewforce's remote MCP server.

## Install

In Cursor Settings -> Plugins, search for Crewforce, click Install, and complete any sign-in prompt.

Or run `/add-plugin crewforce`.

## MCP

```json
{
  "mcpServers": {
    "crewforce": {
      "type": "http",
      "url": "https://mcp.crewforce.app/mcp"
    }
  }
}
```

Crewforce supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Crewforce account.

## What agents can do

| Tool | Description |
| --- | --- |
| `who_is_off` | List everyone scheduled off or on public holiday in the date window, with interactive Wallchart view. |
| `get_my_balance` | Check leave allowance breakdown (contractual, carry forward, TOIL, booked, remaining) for the current or specified user. |
| `request_leave` | Submit a new leave booking or group booking. Validates balances, locked dates, notice rules, and clashes. |
| `list_pending_requests` | List pending leave requests awaiting manager/admin approval. |
| `action_leave_request` | Approve, Decline, or Cancel a leave request by ID. |
| `get_burnout_board` | Retrieve employee burnout risk scores, days since last break, unused leave percentages, and optional Bradford Factor scores. |
| `list_locked_dates` | List configured blackout locked-date rules across the organisation, departments, or users. |
| `create_locked_date` | Create a blackout locked-date rule for the organisation, a department, or a user (Admins only). |
| `delete_locked_date` | Delete a blackout locked-date rule by ID (Admins only). |

## Docs

- Website: https://crewforce.app
- MCP server (crewforce): https://mcp.crewforce.app/mcp

Logo is the Crewforce logo from the vendor's plugin submission.

## License

MIT
