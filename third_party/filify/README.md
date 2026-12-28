# Filify

Cursor plugin that connects agents to [Filify](https://filify.app) through Filify's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Creators on Filify ask about their own campaigns in plain language: which ones they're approved on, their tracking links and discount codes, their gift cards and what the brief asks them to post. Read-only, and each creator sees only their own data.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Filify** and click Install.
3. Complete the Filify sign-in prompt.

Or run `/add-plugin filify`.

## MCP

```json
{
  "mcpServers": {
    "filify": {
      "type": "http",
      "url": "https://mcp.filify.app/creator"
    }
  }
}
```

Filify supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Filify account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Campaigns | List the campaigns the signed-in creator has joined or asked to join, and get everything about one of them: status, tracking link and discount code, gift card, offer, fee and brief. Read-only. | `list_my_campaigns`, `get_my_campaign` |

## Docs

- Website: https://filify.app
- Server URL: https://mcp.filify.app/creator

Logo is the Filify logo from the vendor's plugin submission.

## License

MIT
