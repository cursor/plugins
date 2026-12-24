# SAP Concur

Cursor plugin that connects agents to [SAP Concur](https://www.concur.com) — the cloud platform for travel, expense, and invoice management — through a [Model Context Protocol](https://modelcontextprotocol.io/) server that Cursor hosts.

Work with a company's expense data: expense reports and their entries, receipts, quick expenses, payment types, and report approvals.

## Install

1. A team admin opens **Cursor Settings → Plugins**, searches for **SAP Concur**, and installs it for the team.
2. The admin enters the team's Concur app client (see [Team setup](#team-setup)).
3. Each member signs in to SAP Concur when Cursor prompts them.

Or run `/add-plugin concur` in chat.

## MCP

This plugin ships no `mcp.json`, and that is deliberate.

Cursor runs the server, and the plugin exists only as the opt-in that turns it on for your team. There is no command to run and no MCP endpoint to configure. Because the server is not declared here, you will not find it in a local `mcp.json` and you cannot point another MCP client at it. It is reachable from Cursor only.

## Team setup

Concur apps are registered per company, so Cursor cannot ship one. A team admin supplies the company's own app client once, and every member signs in through it.

### 1. Register an app in SAP Concur

Register an app for your company (through the SAP Concur developer or partner app management) with:

- **Grant type:** authorization code.
- **Redirect URI:** `https://www.cursor.com/agents/mcp/oauth/callback`.
- **Scopes:** `openid user.read identity.user.ids.read identity.user.core.read expense.report.read expense.report.readwrite expense.config.paymenttypes.restricted.read receipts.read receipts.readwrite quickexpense.writeonly EXPRPT EXTRCT IMAGE`.

Keep the client ID and client secret.

### 2. Enter the client in Cursor

Only a team admin can save these:

| Field | Value |
| --- | --- |
| `CLIENT_ID` | Client ID of the Concur app. Required. |
| `CLIENT_SECRET` | Client secret of the Concur app. Required. Stored encrypted and never shown back on plugin listings. |
| `ENVIRONMENT` | `us` for a production company in the US data center (the default when blank), or `us-impl` for an implementation (sandbox) company. |

Only the US production and implementation environments are supported. Companies hosted in other Concur data centers cannot connect yet.

### 3. Members sign in

Each member signs in to SAP Concur with their own account. The connection stays tied to the team whose client issued it, so switching teams in Cursor does not move a member's Concur session to another team's company.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Expense reports | List and read reports and their expenses |
| Receipts | Upload receipts |
| Quick expenses | Create quick expenses for later reports |
| Approvals | Approve reports |
| Profile | Read the signed-in user's profile |

The server is the source of truth for tool names and schemas.

## Notes

- Access follows whatever the signed-in Concur user can see and do, intersected with the app's scopes.
- Expense data can include financial and personal information. Grant the app only the scopes you intend agents to use.
- If sign-in fails with "credentials are not configured for this team", the client ID or secret is missing, or `ENVIRONMENT` is not `us` or `us-impl`.
- Disconnecting is independent on each side: uninstalling the plugin stops Cursor from offering the server, and disabling the app or revoking its tokens in Concur ends Cursor's access to your data.

## Docs

- SAP Concur: https://www.concur.com
- SAP Concur developer center: https://developer.concur.com
- Model Context Protocol: https://modelcontextprotocol.io

Logo is Concur's mark, from the `concur` GitHub organization.

## License

MIT
