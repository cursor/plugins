# FacturaDirecta

Cursor plugin that connects agents to [FacturaDirecta](https://www.facturadirecta.com/en/ia/), online invoicing and accounting software for freelancers and small businesses in Spain, through FacturaDirecta's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find and summarize invoices, estimates, and expenses, with a link to each document in the app; create invoices, estimates, orders, and delivery notes as drafts and issue them when asked; record payments; register purchase invoices and receipts; add clients, suppliers, and products; upload documents to the inbox for scanning and reconcile bank transactions; and read payroll, banks, journal entries, saved tax forms, and reports in the FacturaDirecta companies you allow.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **FacturaDirecta**.
3. Click **Install**, then complete the FacturaDirecta sign-in prompt and approve access.

Or run `/add-plugin facturadirecta` in chat.

In Grok Bot, open **Settings → Plugins**, install **FacturaDirecta**, and complete the same FacturaDirecta sign-in.

## MCP

```json
{
  "mcpServers": {
    "facturadirecta": {
      "type": "http",
      "url": "https://mcp.facturadirecta.com",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through FacturaDirecta sign-in, with dynamic client registration. Cursor or Grok Bot prompts for it when the plugin connects, so there is no API key or client secret to configure, and your password never goes through the agent. When you sign in, you choose which companies the agent can access and whether it can only read or also write in each section.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a FacturaDirecta account on any plan. If you don't have one, you can create it and set up your company while you connect. Companies on FacturaDirecta Clásico can't be connected.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Sales documents | Find invoices, estimates, orders, and delivery notes; create them as drafts; issue a draft when asked |
| Payments | Record payments |
| Purchases & expenses | Register purchase invoices and receipts; summarize expenses by supplier |
| Contacts & products | Add clients, suppliers, and products |
| Inbox | Upload documents to the inbox to be scanned |
| Banks | Read banks and reconcile bank transactions |
| Payroll & accounting | Read payroll and journal entries |
| Taxes | Read the tax forms saved for the Spanish tax agency (303, 111, 130, 390, and others) |
| Reports | Read the same reports as the FacturaDirecta app, such as overdue invoices and invoicing by period |

FacturaDirecta describes the server by capability rather than by tool name. The hosted server is the source of truth for tool names and schemas; see [FacturaDirecta's plugin repository](https://github.com/facturadirecta/facturadirecta-plugin) for the current list.

## Notes

- New invoices, estimates, orders, and delivery notes are created as drafts. A draft isn't issued or reported to the tax agency until you ask the agent to issue it, so check the draft in the app first.
- FacturaDirecta records and issues invoices. It doesn't move money or file tax returns.
- What the agent can read or change follows the companies and per-section read or write permissions you chose at sign-in, your role, and the company's plan. Change them at any time from **Connected apps** in FacturaDirecta.
- Answers link each document so you can check it in the app.
- Logging out of the FacturaDirecta website or mobile app does not revoke the MCP connection. Revoke access by disconnecting the plugin in Cursor, or from **Connected apps** in FacturaDirecta.

## Docs

- FacturaDirecta MCP server: https://www.facturadirecta.com/en/desarrolladores/mcp/
- FacturaDirecta AI: https://www.facturadirecta.com/en/ia/
- FacturaDirecta plugin: https://github.com/facturadirecta/facturadirecta-plugin
- FacturaDirecta API docs: https://github.com/facturadirecta/api-docs
- Server URL: https://mcp.facturadirecta.com

Logo is the official logo published in FacturaDirecta's `facturadirecta/facturadirecta-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
