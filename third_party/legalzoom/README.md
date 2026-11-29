# LegalZoom

Cursor plugin that connects agents to [LegalZoom](https://www.legalzoom.com/), the online legal services company for starting and running a business, through LegalZoom's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search LegalZoom's legal guides and product catalog, compare business structures, walk through an LLC formation checklist, review LLC package options and pricing, and check whether you are eligible for an attorney consultation, all from the signed-in LegalZoom account. Purchases are completed on legalzoom.com.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **LegalZoom**.
3. Click **Install**, then complete the LegalZoom sign-in prompt and authorize access to your account.

Or run `/add-plugin legalzoom` in chat.

## MCP

```json
{
  "mcpServers": {
    "legalzoom": {
      "type": "http",
      "url": "https://www.legalzoom.com/mcp/grok"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against LegalZoom's authorization server at `auth.apigw.legalzoom.com`; the sign-in page is on `www.legalzoom.com`. Cursor registers itself and prompts for LegalZoom sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own LegalZoom account.

LegalZoom's registration endpoint accepts a single loopback redirect URI and rejects custom-scheme and `https://www.cursor.com` callbacks, which is why the plugin requires Cursor 3.22.0 or later and does not declare `"placement": "server"`.

## Before you connect

You need a LegalZoom account; create one for free at [legalzoom.com](https://www.legalzoom.com/) if you do not have one. The server is informational: it helps you research, compare, and plan, and sends you to legalzoom.com to form a business, buy a package, or create a legal document. Attorney-consultation eligibility depends on the plans and services on your account.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Legal guides | Search LegalZoom's library of legal articles and guides on business, estate planning, intellectual property, and other topics |
| Product catalog | Search LegalZoom's products and services (LLCs, corporations, nonprofits, DBAs, trademarks, wills, trusts, and more) and get links to the relevant product pages |
| Business structures | Compare LLCs, corporations, sole proprietorships, and other structures |
| LLC formation | Walk through an LLC formation checklist and review LLC package options and pricing |
| Attorney access | Check whether your account is eligible for an attorney consultation |

The hosted server is the source of truth for tool names and schemas. Ask the agent to search LegalZoom's guides for a topic you know as a read-only smoke test after connecting.

## Notes

- Nothing is purchased through the plugin. When you are ready to form a business, order a package, or create a document, the agent points you to legalzoom.com, where you complete the purchase.
- LegalZoom's guides and product descriptions are general information, not legal advice. For advice on your situation, use an attorney consultation if your account is eligible.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- LegalZoom: https://www.legalzoom.com/
- LegalZoom legal guides: https://www.legalzoom.com/articles
- Server URL: https://www.legalzoom.com/mcp/grok

Logo is LegalZoom's official app icon, the artwork LegalZoom.com, Inc. publishes on the App Store.

## License

MIT
