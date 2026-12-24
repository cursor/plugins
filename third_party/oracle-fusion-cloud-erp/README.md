# Oracle Fusion Cloud ERP

Cursor plugin that connects agents to [Oracle Fusion Cloud ERP](https://www.oracle.com/erp/) — Oracle's cloud ERP — through a [Model Context Protocol](https://modelcontextprotocol.io/) server that Cursor hosts.

Work with an environment's Financials data: payables, receivables, general ledger, cash management, expenses, tax, and subledger accounting.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Oracle Fusion Cloud ERP** and click **Install**.
3. Enter the server URL, username, and password (see [Before you connect](#before-you-connect)).

Or run `/add-plugin oracle-fusion-cloud-erp` in chat.

## MCP

This plugin ships no `mcp.json`, and that is deliberate.

Cursor runs the server, and the plugin exists only as the opt-in that turns it on for your account. There is no command to run and no MCP endpoint to configure.

Because the server is not declared here, you will not find it in a local `mcp.json` and you cannot point another MCP client at it. It is reachable from Cursor only.

## Before you connect

Each person who installs the plugin enters their own three values. These are per-member settings, so a team admin cannot set them for everyone.

There is no sign-in or OAuth flow. The credential is a Fusion user name and password, and the connector can reach only what that user's roles allow.

Take the server URL from your environment details. It must be the Oracle-owned Fusion application domain, a host under `fa.<region>.oraclecloud.com`. A bare host or an https URL is accepted. Plain http, an explicit port, or credentials in the URL are rejected. A vanity domain or the Oracle Cloud sign-in URL is rejected. Example: `acme.fa.us2.oraclecloud.com`.

All three fields are required:

| Field | Value |
| --- | --- |
| `ORACLE_FUSION_SERVER_URL` | The Fusion application domain, such as `acme.fa.us2.oraclecloud.com`. |
| `ORACLE_FUSION_USERNAME` | A Fusion user whose roles grant the Financials data you want to use. |
| `ORACLE_FUSION_PASSWORD` | The user's password. Treated as a secret and never shown back. |

## What agents can do

The connector covers the Oracle Fusion Cloud Financials REST API.

| Category | Capabilities |
| --- | --- |
| Payables | Invoices and payables setup |
| Receivables | Customer transactions, receipts, AutoInvoice, and collections |
| General Ledger | Budgets and intercompany transactions |
| Cash Management | Bank accounts and cash management setup |
| Expenses | Expense reports and expense setup |
| Tax and accounting | Tax setup, subledger accounting rules, joint venture accounting, and US Federal Financials |

The server is the source of truth for tool names and schemas.

Out of scope: Oracle Fusion HCM, supply chain (procurement, inventory, order management, manufacturing), CX Sales, and Oracle NetSuite.

## Notes

- Access follows the Fusion user's roles and data access sets.
- Some tools create and update records in the environment. Review every tool call before you approve it.
- Disconnecting the connector in Cursor deletes the saved server URL, username, and password.

## Docs

- Oracle Fusion Cloud ERP: https://www.oracle.com/erp/
- REST API for Oracle Fusion Cloud Financials: https://docs.oracle.com/en/cloud/saas/financials/latest/farfa/index.html
- Model Context Protocol: https://modelcontextprotocol.io

Logo is Oracle's official mark.

## License

MIT
