# officina.it

Cursor plugin that connects agents to [officina.it](https://officina.it) through officina.it's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

officina.it, made by Pizza Digital, is workshop management software for Italian garages, tyre shops, and body shops. It keeps appointments, quotes, worksheets, invoices, parts stock, and customer messages in one place. Its MCP server gives the agent read-only access to the signed-in workshop's data.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **officina.it**.
3. Click **Install**, then sign in with your own officina.it account and approve access.

Or run `/add-plugin officina` in chat.

In Grok Bot, open **Settings → Plugins**, install **officina.it**, and complete the same officina.it sign-in.

## MCP

```json
{
  "mcpServers": {
    "officina": {
      "type": "http",
      "url": "https://mcp.officina.it/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. officina.it uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for officina.it sign-in when the plugin connects, and each user signs in with their own officina.it account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | What the agent can read |
| --- | --- |
| Customers | Customer records |
| Vehicles | Vehicles on file and their history |
| Worksheets and quotes | Worksheets (work orders) and quotes |
| Invoices | Invoices issued by the workshop |
| Calendar | Appointments in the workshop calendar |

The server exposes this data through two tools: `search_api`, which finds the right read operation in the officina.it API for a question, and `call_read`, which runs it and returns the result.

## Notes

- The server is read-only. It cannot create worksheets or invoices, change appointments, or send WhatsApp, email, or SMS messages to customers; do those in officina.it.
- Results include personal data about your customers and their vehicles. Share them only where your privacy obligations allow.
- Revoke access by disconnecting the plugin.

## Docs

- officina.it API and MCP: https://officina.it/api#mcp
- officina.it guides: https://officina.it/guide
- Pizza Digital: https://pizzadigital.net
- Server URL: https://mcp.officina.it/mcp

Logo is officina.it's official mark, from the `officina-it` GitHub organization avatar, resized to 256×256. It matches the site icon on officina.it.

## License

MIT
