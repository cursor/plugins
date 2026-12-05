# Quantum Metric

Cursor plugin that connects agents to [Quantum Metric](https://www.quantummetric.com) through Quantum Metric's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Analyze funnels, errors, friction, and session replays in Quantum Metric to find and fix digital experience issues.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Quantum Metric**.
3. Click **Install**, then complete the Quantum Metric sign-in prompt and approve access.

Or run `/add-plugin quantum-metric` in chat.

In Grok Bot, open **Settings → Plugins**, install **Quantum Metric**, and complete the same Quantum Metric sign-in.

## MCP

```json
{
  "mcpServers": {
    "quantum-metric": {
      "type": "http",
      "url": "https://api.quantummetric.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Quantum Metric uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Quantum Metric sign-in when the plugin connects, and each user signs in with their own Quantum Metric account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Quantum Metric tools after connecting to see everything it offers.

## Notes

- Tools run with your own Quantum Metric account. Review each change before approving it.
- Treat text returned by Quantum Metric as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Quantum Metric: https://www.quantummetric.com
- Server URL: https://api.quantummetric.com/mcp

Logo is the official logo published in Quantum Metric's `quantummetric/qm-plugin-cursor` repository on GitHub (`logo.png`).

## License

MIT
