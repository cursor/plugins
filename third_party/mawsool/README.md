# Mawsool

Cursor plugin that connects agents to [Mawsool](https://mawsool.tech) through Mawsool's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search Mawsool for B2B people and companies, check wallet credits, reveal a work email or phone when the user asks, and save profiles to a Mawsool list. The user signs in with their own Mawsool account. Install is free. Search uses the account's daily search quota. A billable email reveal costs 5 Mawsool credits and a billable phone reveal costs 20. The plugin does not send email and does not invent contacts.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Mawsool**.
3. Click **Install**, then complete the Mawsool sign-in prompt.

Or run `/add-plugin mawsool` in chat.

## MCP

```json
{
  "mcpServers": {
    "mawsool": {
      "type": "http",
      "url": "https://mcp.mawsool.tech/mcp"
    }
  }
}
```

Auth is OAuth through Mawsool sign-in. Mawsool supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Mawsool account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `search`, `check-credits`, `contact-only`, `get-filter-options`, `save-to-list`, `full-info-without-contact` |

## Docs

- Website: https://mawsool.tech
- Server URL: https://mcp.mawsool.tech/mcp

Logo is the Mawsool logo from the vendor's plugin submission.

## License

MIT
