# Lumos

Cursor plugin that connects agents to [Lumos](https://lumos.com), the identity and access management platform, through the official hosted [Lumos Admin MCP server](https://docs.lumos.com/for-admins/lumos-ai/lumos-admin-mcp).

Lumos manages human and agent access and non-human identities in one place. Through the Admin MCP server, agents can list and act on Task Center tasks (approvals, provisioning, deprovisioning, and error tasks), list, create, update, and archive Knowledge Hub entries, and inspect and configure the approval and request workflows behind AppStore apps, all as the signed-in Lumos admin.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Lumos**.
3. Click **Install**, then complete the Lumos sign-in prompt and approve the consent screen.

Or run `/add-plugin lumos` in chat.

## MCP

```json
{
  "mcpServers": {
    "lumos": {
      "type": "http",
      "url": "https://api.lumos.com/mcp/admin"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Lumos's authorization server at `b.app.lumosidentity.com`; protected-resource metadata is at `api.lumos.com/.well-known/oauth-protected-resource/mcp/admin`. Cursor registers itself and prompts for Lumos sign-in when the plugin connects, so there is no API key or client ID to configure. You sign in through your organization's identity provider, the same way you sign in to Lumos, and approve a consent screen that lists the requested permissions grouped by toolset. Every call runs as you, and the connection can never do more than your Lumos role allows.

## Before you connect

You need a Lumos account with a privileged (admin) role. This plugin wraps the **Admin** server; Lumos also runs a separate User server at `https://api.lumos.com/mcp/user` for searching the AppStore and requesting access for yourself, which this plugin does not include.

### Toolsets

The Admin server groups its tools into toolsets selected with a `toolsets` query parameter on the server URL. With no parameter, as configured above, Lumos loads the read-only `core` toolset: `list_task_center_tasks`, `get_task_center_task`, `list_knowledge`, and `get_knowledge`. To take actions, edit the URL in the plugin's MCP settings and append the toolsets you need, for example:

```text
https://api.lumos.com/mcp/admin?toolsets=task-center,knowledge-hub,appstore
```

`?toolsets=all` loads every tool. Toolset names are lowercase kebab-case. Toolsets and granted scopes are fixed at connection time, so after changing the URL reconnect the plugin; to add scopes you did not approve the first time, remove and re-add the plugin so Cursor requests consent again.

## What agents can do

| Toolset | Scopes | Read | Write |
| --- | --- | --- | --- |
| `core` (default) | read scopes below | `list_task_center_tasks`, `get_task_center_task`, `list_knowledge`, `get_knowledge` | — |
| `task-center` | `lumos:admin:task-center:read`, `lumos:admin:task-center:write` | `list_task_center_tasks`, `get_task_center_task` | `act_on_task_center_task` (approve, deny, override, reassign, confirm or deny provisioning, confirm deprovisioning, resolve an error task) |
| `knowledge-hub` | `lumos:admin:knowledge-hub:read`, `lumos:admin:knowledge-hub:write` | `list_knowledge`, `get_knowledge` | `create_knowledge`, `update_knowledge`, `delete_knowledge` (archive) |
| `appstore` | `lumos:admin:appstore:read`, `lumos:admin:appstore:write` | `list_apps`, `list_app_permissions`, `list_assignees`, `get_approval_config`, `get_provisioning_workflow` | `update_app_config`, `update_approval_config`, `update_permission_config` |

The hosted server is the source of truth for tool names and schemas; see [Lumos Admin MCP](https://docs.lumos.com/for-admins/lumos-ai/lumos-admin-mcp) for the current toolset catalog. Ask "What tasks are waiting on me in Lumos?" as a read-only smoke test after connecting; it calls `list_task_center_tasks`.

## Notes

- OAuth scopes are a ceiling, not a grant. Lumos only issues the scopes your role allows, and every tool call is also checked against your Lumos role, so a write tool can be hidden or denied even after you approve its scope.
- `act_on_task_center_task` approves, denies, or reassigns real access requests and provisioning tasks. Have the agent show the task details (`get_task_center_task`) and confirm before acting.
- `update_approval_config` is a full replacement of the approval template for an app or permission, not a merge. Read the current config with `get_approval_config` first.
- `delete_knowledge` archives (soft-deletes) an entry rather than removing it.
- Every MCP action is recorded in your Lumos Activity Log, tagged with the MCP tool and OAuth client, and flows to your SIEM export if you use one.
- Access tokens last one hour and refresh tokens up to 30 days (7 days idle). Revoke access by disconnecting the plugin in Cursor; deactivating a user in Lumos also ends their MCP access.

## Docs

- Lumos Admin MCP: https://docs.lumos.com/for-admins/lumos-ai/lumos-admin-mcp
- Lumos MCP overview: https://docs.lumos.com/docs/mcp
- Security and authentication: https://docs.lumos.com/docs/mcp-authsecurity-for-iam
- Server URL: https://api.lumos.com/mcp/admin

Logo is the gradient "L" mark from Lumos's official logo on lumos.com, cropped from the wordmark SVG and rasterized to 256×256.

## License

MIT
