# Microsoft Dynamics 365 Sales

Cursor plugin that connects agents to [Microsoft Dynamics 365 Sales](https://www.microsoft.com/dynamics-365/products/sales) through a [Model Context Protocol](https://modelcontextprotocol.io/) server that Cursor hosts and credentials.

Work with your Dynamics 365 Sales data: accounts, contacts, leads, opportunities, cases, knowledge articles, and activities such as tasks, appointments, phone calls, emails, and notes.

## Install

1. A team admin opens **Cursor Settings → Plugins**, searches for **Dynamics 365 Sales**, and installs it for the team.
2. The admin enters the team's organization URL (see [Team setup](#team-setup)).
3. Each member signs in to Microsoft when Cursor prompts them.

Or run `/add-plugin dynamics-365-sales` in chat.

## MCP

This plugin ships no `mcp.json`, and that is deliberate.

Every other connector in this repository either points at a vendor's hosted endpoint or runs a package locally over stdio, so it carries its own server definition. Dynamics 365 Sales does not: Cursor runs the server, and the plugin exists only as the opt-in that turns it on for your team. There is no command to run, no MCP endpoint to configure, and no API key or client secret to paste.

One consequence worth knowing: because the server is not declared here, you will not find it in a local `mcp.json` and you cannot point another MCP client at it. It is reachable from Cursor only.

## Team setup

Each Dynamics 365 Sales environment has its own organization URL, and Microsoft issues a separate token for each one, so Cursor needs to know which environment your team uses. Cursor owns the OAuth client, so you do not need an Azure app registration of your own.

Only a team admin can save this field:

| Field | Value |
| --- | --- |
| `ORGANIZATION_URL` | Your environment's URL, for example `https://contoso.crm.dynamics.com`, or just the host `contoso.crm.dynamics.com`. You can find it in the address bar when Dynamics 365 Sales is open, or as the environment URL in the Power Platform admin center. |

The URL must use `https` on a commercial-cloud Dynamics host (`<org>.crm.dynamics.com`, or a regional one such as `<org>.crm4.dynamics.com`). Government and other sovereign-cloud hosts are not supported.

If an admin changes the organization URL later, every member's connection is cleared and each member signs in again, so no one keeps a token for the old environment.

## Before you connect

Sign-in uses OAuth 2.0 against Microsoft (Entra ID) and only accepts work or school accounts; personal Microsoft accounts cannot connect. Depending on your tenant's settings, a tenant administrator may need to consent once before members can connect.

Each member needs a Dynamics 365 Sales license and a security role in the environment. Without one, sign-in can succeed but every request is refused.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Accounts and contacts | List, search, read, create, update, and delete accounts and contacts |
| Leads | List, search, read, create, update, delete, and qualify leads |
| Opportunities | List, search, read, create, update, and delete opportunities, and mark them won or lost |
| Cases and knowledge | Work with cases and knowledge articles, including article versions and publishing state |
| Activities | Work with tasks, appointments, phone calls, emails, and notes |
| Metadata | List entities and owners, and look up entity metadata |

The server is the source of truth for tool names and schemas.

## Notes

- The Microsoft permission Cursor requests is Dynamics CRM `user_impersonation`, which despite its name means "act as the signed-in user". Access follows that user's Dynamics 365 security roles, so the connector cannot reach records the user has no permission for.
- Some tools create, update, and delete Dynamics 365 records. Review every tool call before you approve it.
- Disconnecting is two independent steps: uninstalling the plugin stops Cursor from offering the server, and revoking Cursor's access in your Microsoft account or Entra ID settings ends Cursor's access to your data.

## Docs

- Dynamics 365 Sales: https://www.microsoft.com/dynamics-365/products/sales
- Dataverse Web API: https://learn.microsoft.com/power-apps/developer/data-platform/webapi/overview
- Model Context Protocol: https://modelcontextprotocol.io

Logo is Microsoft's Dynamics 365 mark.

## License

MIT
