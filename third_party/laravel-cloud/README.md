# Laravel Cloud

Cursor plugin that connects agents to [Laravel Cloud](https://laravel.com/cloud), the managed hosting platform for Laravel applications, through Laravel Cloud's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Deploy, manage, and debug your Laravel Cloud apps: create applications and environments from your Git repository, add databases, caches, and object storage, set environment variables and domains, run commands such as `php artisan migrate`, and read deployment logs, exceptions, and metrics in the organizations you authorize.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Laravel Cloud**.
3. Click **Install**, then complete the Laravel Cloud sign-in prompt. Choose an access level for each organization (**Read & write**, **Read**, or **No access**) and click **Authorize**.

Or run `/add-plugin laravel-cloud` in chat.

## MCP

```json
{
  "mcpServers": {
    "laravel-cloud": {
      "type": "http",
      "url": "https://cloud.laravel.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against `cloud.laravel.com`, with the single scope `mcp:use`. Cursor registers itself and prompts for Laravel Cloud sign-in when the plugin connects, so there is no API token or client ID to configure. Sign-in reuses your existing Laravel Cloud browser session.

## Before you connect

You need a Laravel Cloud account that belongs to at least one organization. The consent screen sets an access level per organization:

- **Read & write** — perform any action your permissions allow
- **Read** — view resources your permissions allow, without making changes
- **No access** — nothing in that organization

Your role in each organization still applies on top of the access level: if your role cannot edit environment variables, the agent cannot either, even with Read & write access. Changes the agent makes affect real applications, and Laravel Cloud bills your organization for any resources it creates.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Applications and environments | Create, update, start, stop, and delete applications and environments, and configure preview environments |
| Deployments | Trigger deployments and read deployment status and build logs |
| Compute | Manage instances, instance sizes, and background processes |
| Environment variables and secrets | Set and delete environment variables, and manage and link secrets |
| Databases | Create databases and schemas, take snapshots, and restore backups into a new cluster |
| Caches, object storage, and WebSockets | Create, update, attach, and detach caches, buckets, and WebSocket servers |
| Domains and network | Add and verify custom domains and purge the edge cache |
| Queues | Pause queues, purge jobs, and retry or delete failed jobs |
| Commands | Run commands, such as `php artisan migrate`, on an environment and read their output |
| Monitoring | Read environment logs, metrics, exceptions, and usage |
| Organizations | Invite and remove members, and manage roles |
| Agent skills | Fetch Laravel Cloud guides with `get-skill`, such as preparing an app for its runtime, connecting a custom domain, debugging a running app, and reducing costs |

Laravel Cloud marks each tool as read-only or able to make changes, so Cursor can decide which calls need your approval. The hosted server is the source of truth for tool names and schemas; see [What your agent can do](https://laravel.com/cloud/docs/mcp-server#what-your-agent-can-do) for Laravel Cloud's own summary.

## Notes

- Deleting core infrastructure (applications, environments, databases, caches, buckets, domains, compute instances, secrets, and WebSocket servers) cannot happen through the MCP server alone. The tool returns a link to that resource's deletion dialog in the Laravel Cloud dashboard, where you confirm it yourself.
- Stopping an environment or detaching a resource does not remove it, and Laravel Cloud keeps billing for anything still provisioned.
- Commands run against the live environment. Confirm the environment before letting the agent run one.
- Database passwords and environment variable values are masked unless the agent specifically requests them and your permissions allow you to view them. Secret values cannot be read back after they are saved.
- Logs, issues, and other content the agent reads can contain prompt injection. Prefer **Read** access for organizations the agent only needs to inspect, and **No access** for organizations it does not need.
- Laravel Cloud cannot verify the client name shown on the authorization screen; only authorize requests you started yourself.
- Review or revoke connections under **Authorized applications** in your Laravel Cloud account's security settings, or disconnect the plugin in Cursor. Reconnecting can add a new entry instead of updating the existing one; revoke entries you no longer use.

## Docs

- Laravel Cloud MCP server: https://laravel.com/cloud/docs/mcp-server
- Roles and permissions: https://laravel.com/cloud/docs/rbac
- Laravel Cloud docs: https://laravel.com/cloud/docs/intro
- Server URL: https://cloud.laravel.com/mcp

Logo is Laravel Cloud's official mark, the icon published on laravel.com.

## License

MIT
