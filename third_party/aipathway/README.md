# AI Pathway

Cursor plugin that connects agents to a business's Xero, ServiceM8 or Simpro through [AI Pathway](https://aipathway.com.au), a hosted remote [Model Context Protocol](https://modelcontextprotocol.io/) server built for small businesses and the bookkeepers and accountants who look after them.

Read who owes you, the bills waiting to be paid, recent invoices, contacts and the financial reports. Write promise-to-pay notes against an invoice, and draft invoices and bills that a person approves in Xero. Agents never send invoices, approve bills or make payments in Xero.

## What it adds to a read-only Xero connection

- **Writes, fenced.** Promise-to-pay notes and drafts land in Xero for a person to approve. Nothing is sent to the customer, approved or paid in Xero by the agent.
- **Practices.** A bookkeeper or accountant signs in once and works across every client organisation by name. A key can be limited to chosen clients, so a junior sees five clients while a partner sees forty.
- **Job systems.** ServiceM8 and Simpro jobs alongside Xero, matched by job.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **AI Pathway**.
3. Click **Install**, then sign in with Xero and pick your organisation. New users get an account from that same sign-in.

Or run `/add-plugin aipathway` in chat.

## MCP

```json
{
  "mcpServers": {
    "aipathway": {
      "type": "http",
      "url": "https://connect.aipathway.com.au/api/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE against `connect.aipathway.com.au`, with dynamic client registration and client ID metadata documents supported. You do not need a Xero developer app or a client ID. AI Pathway holds the Xero connection; each person signs in and the agent works with that account's access. Connections can be turned off in one click on the Keys page at https://connect.aipathway.com.au/app/keys.

The server is the source of truth for tool names and schemas.

## Pricing

Free for 14 days with no card, then Bot Starter at $19 AUD a month per business. See https://aipathway.com.au.

## Support

hello@aipathway.com.au

## License

MIT
