# Laravel Cloud

Cursor plugin that connects agents to [Laravel Cloud](https://laravel.com/cloud) through Laravel Cloud's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Create and configure applications and environments, trigger deployments and read build logs, manage compute, databases, caches, object storage, WebSockets, domains, and queues, run commands such as `php artisan migrate`, and read logs, metrics, exceptions, and usage in the Laravel Cloud organizations you authorize.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Laravel Cloud**.
3. Click **Install**, then complete the Laravel Cloud sign-in prompt. Choose an access level for each organization (Read & write, Read, or No access) and click **Authorize**.

Or run `/add-plugin laravel-cloud` in chat.

In Grok Bot, open **Settings → Plugins**, install **Laravel Cloud**, and complete the same Laravel Cloud sign-in.

## MCP

```json
{
  "mcpServers": {
    "laravel-cloud": {
      "type": "http",
      "url": "https://cloud.laravel.com/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against `cloud.laravel.com`, with the single scope `mcp:use`. Cursor registers itself and prompts for Laravel Cloud sign-in when the plugin connects, so there is no API token or client ID to configure. Sign-in reuses your Laravel Cloud browser session.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Laravel Cloud's registration endpoint accepts localhost, `cursor://`, and https Cursor callbacks and rejects `grokbot://`.

## Before you connect

You need a Laravel Cloud account that belongs to at least one organization. The consent screen sets an access level per organization:

- **Read & write** — perform any action your permissions allow
- **Read** — view resources without making changes
- **No access** — nothing in that organization

Your role in each organization still applies on top of the access level. If your role cannot edit environment variables, the agent cannot either, even with Read & write access. Changes the agent makes affect real applications, and Laravel Cloud bills your organization for any resources it creates.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Applications & environments | Create, update, start, stop, and delete applications and environments; configure preview environments |
| Deployments | Trigger deployments; read deployment status and build logs |
| Compute | Manage app instances, instance sizes, and background processes |
| Variables & secrets | Set and delete environment variables; create and link secrets |
| Databases | Create databases and schemas, take snapshots, and restore backups into a new cluster |
| Caches, storage & WebSockets | Create, update, attach, and detach caches, object storage buckets, and WebSocket servers |
| Domains & network | Add and verify custom domains; purge the edge cache |
| Queues | Pause queues, purge jobs, and retry or delete failed jobs |
| Commands | Run commands on an environment and read their output |
| Monitoring | Read environment logs, metrics, exceptions, and usage |
| Organizations | Invite and remove members and manage roles |
| Skills | Fetch Laravel Cloud guides with `get-skill`, such as preparing an app for its runtime, connecting a custom domain, debugging a running app, and reducing costs |

Laravel Cloud marks each tool as read-only or able to make changes. The hosted server is the source of truth for tool names and schemas; see [What your agent can do](https://laravel.com/cloud/docs/mcp-server#what-your-agent-can-do) for Laravel Cloud's own summary.

## Notes

- Deleting core infrastructure (applications, environments, databases, caches, buckets, domains, compute instances, secrets, and WebSocket servers) cannot happen through the MCP alone. The tool returns a link to that resource's deletion dialog in the Laravel Cloud dashboard, where you confirm it yourself.
- Stopping an environment or detaching a resource does not remove it, and Laravel Cloud keeps billing for anything still provisioned.
- Commands like `php artisan migrate` run against the live environment. Confirm the environment before letting the agent run one.
- Database passwords and environment variable values are masked unless the agent asks for them and your role can view them. Secret values cannot be read back after they are saved.
- Logs and other content the agent reads can contain prompt injection. Prefer **Read** access for organizations the agent only needs to inspect.
- Review or revoke connections under **Authorized applications** in your [Laravel Cloud security settings](https://cloud.laravel.com/profile/security), or disconnect the plugin in Cursor. Reconnecting can add a new entry instead of updating the existing one; revoke entries you no longer use.

## Docs

- Laravel Cloud MCP server: https://laravel.com/cloud/docs/mcp-server
- Roles and permissions: https://laravel.com/cloud/docs/rbac
- Laravel Cloud docs: https://laravel.com/cloud/docs/intro
- Server URL: https://cloud.laravel.com/mcp

Logo is Laravel Cloud's official mark, the apple-touch-icon published on laravel.com.

## License

MIT
