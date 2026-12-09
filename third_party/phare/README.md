# Phare

Cursor plugin that connects agents to [Phare](https://phare.io/mcp), the uptime monitoring and status page platform, through Phare's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check monitor status and uptime reports; create, update, pause, and delete uptime monitors and heartbeats; open, update, and recover incidents and post incident updates; schedule, complete, and cancel maintenance windows; manage status pages, alert rules, integrations, and projects; and list the members of your Phare organization.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Phare**.
3. Click **Install**, then complete the Phare sign-in prompt and approve access.

Or run `/add-plugin phare` in chat.

In Grok Bot, open **Settings → Plugins**, install **Phare**, and complete the same Phare sign-in.

## MCP

```json
{
  "mcpServers": {
    "phare": {
      "type": "http",
      "url": "https://mcp.phare.io/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with PKCE and dynamic client registration through Phare sign-in, so there is no API key or client ID to configure. After you log in, Phare shows the application, your email address, organization, and role; click **Approve** to connect. Access tokens expire after one hour. Each user signs in with their own Phare account, and the connection acts as that user with their role.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Phare account with a verified email address and access to at least one project. Admins and the owner access every project; other members access the projects they are part of. The agent only sees the tools your [role](https://docs.phare.io/user-management#roles) can use: viewers get the read tools, and responders also get the tools that manage incidents and maintenance windows.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Account | `whoami` | None |
| Projects | `list_projects`, `get_project` | `create_project`, `update_project`, `delete_project` |
| Members | `list_users`, `get_user` | None |
| Integrations | `list_integrations`, `get_integration` | `create_integration`, `update_integration`, `delete_integration` |
| Alert rules | `list_alert_rules`, `get_alert_rule` | `create_alert_rule`, `update_alert_rule`, `delete_alert_rule` |
| Monitors | `list_monitors`, `get_monitor`, `get_monitor_report` | `create_monitor`, `update_monitor`, `pause_monitor`, `resume_monitor`, `delete_monitor` |
| Heartbeats | `list_heartbeats`, `get_heartbeat` | `create_heartbeat`, `update_heartbeat`, `pause_heartbeat`, `resume_heartbeat`, `delete_heartbeat` |
| Reports | `get_report` | None |
| Incidents | `list_incidents`, `get_incident` | `create_incident`, `update_incident`, `recover_incident`, `delete_incident` |
| Incident updates | `list_incident_updates`, `get_incident_update` | `create_incident_update`, `update_incident_update`, `delete_incident_update` |
| Maintenance windows | `list_maintenance_windows`, `get_maintenance_window` | `create_maintenance_window`, `update_maintenance_window`, `complete_maintenance_window`, `cancel_maintenance_window`, `delete_maintenance_window` |
| Status pages | `list_status_pages`, `get_status_page`, `get_status_page_current_status` | `create_status_page`, `update_status_page`, `delete_status_page` |

Phare listed 58 tools at the time of writing, each running an endpoint of the Phare API. The hosted server is the source of truth for tool names and schemas; see [Phare's MCP server documentation](https://docs.phare.io/integrations/mcp#tools) for the current list. Call `whoami` as a read-only smoke test after connecting; it returns your role, permissions, and the projects you can access.

## Notes

- Have the agent call `whoami` first. Most tools act inside one project and need a `project_id`; name the project in your request if you have several.
- `delete_project` also deletes every monitor, incident, status page, and alert rule in the project. Confirm before any `delete_` tool.
- Phare opens incidents on its own when a monitor fails, so `create_incident` is for outages the monitors didn't catch. Incident updates and maintenance windows appear on the linked public status pages right away, and an update with the `resolved` state recovers the incident. Check the text before it is published.
- `create_maintenance_window` takes start and end times to the minute with a timezone offset, and a `monitoring_mode` of `pause`, `mute`, or `normal`.
- `get_report` and `get_monitor_report` cover up to one year (the last 30 days by default) and return durations in seconds.
- List tools return 20 results per page by default, up to 100 with `per_page`.
- The MCP server is rate limited to 100 requests per minute, shared across the organization.
- The server can't manage API keys, invitations, members, roles, single sign-on, organization settings, or billing.
- Revoke access by disconnecting the plugin, or remove the application from the connected applications in your Phare user settings. An application unused for 30 days must be connected again.

## Docs

- Phare MCP server: https://docs.phare.io/integrations/mcp
- Phare API reference: https://docs.phare.io/api-reference/introduction
- Server URL: https://mcp.phare.io/mcp

Logo is the official logo published in Phare's `phare/cursor-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
