# Phrase

Cursor plugin that connects agents to [Phrase](https://developers.phrase.com/en/mcp-server) through Phrase's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Phrase is a language intelligence platform. Work with Phrase translation, terminology, and quality tools.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Phrase**.
3. Click **Install**, then complete the Phrase sign-in prompt and approve access.

Or run `/add-plugin phrase` in chat.

In Grok Bot, open **Settings → Plugins**, install **Phrase**, and complete the same Phrase sign-in.

## MCP

```json
{
  "mcpServers": {
    "phrase": {
      "type": "http",
      "url": "https://mcp.eu.phrase.com",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Phrase uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Phrase sign-in when the plugin connects, and each user signs in with their own Phrase account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Phrase tools after connecting to see everything it offers.

## Notes

- This plugin uses Phrase's EU data center endpoint (`https://mcp.eu.phrase.com`). Phrase also runs a US endpoint (`https://mcp.us.phrase.com`) for accounts hosted in the US data center, which this plugin does not include.
- Tools run with your own Phrase account. Review each change before approving it.
- Treat text returned by Phrase as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Phrase: https://developers.phrase.com/en/mcp-server
- Server URL: https://mcp.eu.phrase.com

Logo is the official logo published in Phrase's `phrase/phrase-mcp-registry` repository on GitHub (`assets/logo.png`).

## License

MIT
