# Xero

Cursor plugin that connects agents to [Xero](https://www.xero.com) through Xero's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read a Xero organisation's invoices, contacts, payments, bank transactions, organisation settings, and reports: profit and loss, balance sheet, aged receivables and payables, and 1099. The server is read-only. Agents cannot create, edit, approve, reconcile, or pay anything in Xero.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Xero**.
3. Click **Install**, then set the Xero client ID (below) and complete the Xero sign-in prompt.

Or run `/add-plugin xero` in chat.

## MCP

```json
{
  "mcpServers": {
    "xero": {
      "type": "http",
      "url": "https://mcp.xero.com/mcp",
      "auth": {
        "CLIENT_ID": "${CLIENT_ID}"
      }
    }
  }
}
```

Auth is OAuth 2.0 with PKCE against `identity.xero.com`. Xero has no client registration endpoint, so the plugin needs the client ID of a Xero app. A PKCE app has no client secret.

## Setup

1. Sign in at [developer.xero.com](https://developer.xero.com), open **My Apps**, and create an app with **Auth code with PKCE** as the grant type.
2. Register the redirect URIs Cursor uses. Xero matches them exactly and accepts only https, or http on localhost.

   | Surface | Redirect URI |
   | --- | --- |
   | Desktop | `http://localhost:8787/callback` |
   | Web and Cloud Agents | `https://www.cursor.com/agents/mcp/oauth/callback` |

3. Copy the app's **Client ID** and set it as **Xero client ID** in **Dashboard → Plugins → Configure**.
4. Complete the Xero sign-in when Cursor prompts, and choose the organisations to share on Xero's consent screen.

On a team marketplace an admin can set the client ID once for everyone. Each member still signs in to Xero, so tool calls run with that member's Xero access.

## Scopes

The server asks for `openid`, `profile`, `email`, `offline_access`, `accounting.settings`, `accounting.settings.read`, `accounting.invoices.read`, `accounting.contacts.read`, `accounting.payments.read`, `accounting.banktransactions.read`, `accounting.reports.profitandloss.read`, `accounting.reports.balancesheet.read`, `accounting.reports.aged.read`, and `accounting.reports.tenninetynine.read`. `offline_access` is what makes Xero issue a refresh token. Access tokens last 30 minutes.

The server is the source of truth for tool names and schemas.

## Docs

- Xero AI and MCP: https://developer.xero.com/ai
- Xero OAuth 2.0 with PKCE: https://developer.xero.com/documentation/guides/oauth2/pkce-flow
- Xero OAuth 2.0 scopes: https://developer.xero.com/documentation/guides/oauth2/scopes/

Logo is Xero's official mark, from the `XeroAPI` GitHub organization.

## License

MIT
