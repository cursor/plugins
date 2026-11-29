# Rewst

Cursor plugin that connects agents to [Rewst](https://rewst.io), the automation platform for MSPs and IT teams, through Rewst's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build and run Rewst workflows, forms, apps, and integrations; inspect workflow runs and results; and manage credentials, org variables, and tenant settings in the signed-in Rewst organization.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Rewst**.
3. Click **Install**, then complete the Rewst sign-in prompt and approve the requested scopes for your organization.

Or run `/add-plugin rewst` in chat.

In Grok Bot, open **Settings → Plugins**, install **Rewst**, and complete the same Rewst sign-in.

## MCP

```json
{
  "mcpServers": {
    "rewst": {
      "type": "http",
      "url": "https://app.rewst.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Rewst's authorization server at `app.rewst.ai`. Cursor registers itself and prompts for Rewst sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Rewst account, and the connection has the same access as that user in the organization, limited to the scopes approved on the consent screen.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Rewst's registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

Rewst also issues MCP tokens (**Settings → AI Access**) for clients that cannot do OAuth. Cursor supports OAuth, so you do not need a token.

## Before you connect

You need a Rewst account on **app.rewst.ai**. The MCP server is part of the current Rewst platform and does not connect to Rewst Classic (`app.rewst.io`, `app.eu.rewst.io`, `app.rewst.eu`, `app.rewst.asia`).

The server asks for a broad set of scopes, most of them paired read/write: `workflows:*` (including `run`, `execute`, `publish`, `delete`), `forms:*`, `apps:*`, `integrations:*`, `automation-assets:*`, `org-variables:*`, `secrets:*` (including `execute`), `auth-methods:*`, `tenants:*`, `projects:*`, `marketplace:*`, `microsoft:*`, `org-mappings:*`, `universal-nodes:*`, `datastore:*`, `fabric:*`, `agent:*`, and `roles:read`. Review them on the consent screen; what the agent can do is bounded by both the granted scopes and your Rewst role.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Workflows | List, read, create, update, publish, and delete workflows and their tasks and triggers; run and test workflows |
| Runs | List workflow executions, read execution context and task logs, review execution stats and time saved, stop a running execution |
| Forms | List, read, create, update, publish, submit, and delete forms |
| Apps | List, read, create, update, publish, and delete App Builder sites |
| Integrations & actions | List integrations and their actions, search and invoke actions, manage integration configuration and auth methods |
| Automation assets & marketplace | Browse and manage automation assets (crates, templates, tags) and marketplace content |
| Org variables & secrets | Read and write organization variables and stored credentials, and use credentials in actions |
| Tenants & projects | Read and update organizations, sub-organizations, org mappings, projects, and role assignments |
| Platform | Look up the signed-in user and tenant (`context_whoami`), search Rewst documentation |

The hosted server is the source of truth for tool names and schemas; see [MCP servers and Rewst](https://docs.rewst.help/rewst-documentation/documentation/rewst-agent/mcp-servers-and-rewst) in the Rewst docs. Call `context_whoami` as a read-only smoke test after connecting; it returns your user ID, tenant ID, and granted scopes.

## Notes

- Running or testing a workflow, submitting a form, and invoking an integration action perform real work in your tenant and in the connected tools (PSA, RMM, Microsoft 365, and so on). Have the agent show you the workflow, inputs, and target organization before you approve a run.
- Writing org variables and stored credentials changes what your live automations use. Deleting workflows, forms, or apps and killing a running execution cannot be undone.
- Tool arguments and results can contain integration keys and organization variables. Treat chat transcripts that include them as sensitive.
- Access tokens expire. If tools start failing with auth errors, disconnect and reconnect the plugin in Cursor to sign in again.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- MCP servers and Rewst: https://docs.rewst.help/rewst-documentation/documentation/rewst-agent/mcp-servers-and-rewst
- AI basics: https://docs.rewst.help/rewst-documentation/documentation/rewst-agent/ai-basics
- Server URL: https://app.rewst.ai/mcp

Logo is Rewst's official rooster mark, the favicon published on rewst.io.

## License

MIT
