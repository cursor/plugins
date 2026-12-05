# Expo

Cursor plugin that connects agents to [Expo](https://docs.expo.dev/skills/) through Expo's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Develop, verify, deploy, and monitor mobile apps with Expo and React Native.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Expo**.
3. Click **Install**, then complete the Expo sign-in prompt and approve access.

Or run `/add-plugin expo` in chat.

In Grok Bot, open **Settings → Plugins**, install **Expo**, and complete the same Expo sign-in.

## MCP

```json
{
  "mcpServers": {
    "expo": {
      "type": "http",
      "url": "https://mcp.expo.dev/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Expo uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Expo sign-in when the plugin connects, and each user signs in with their own Expo account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

The hosted server is the source of truth for tool names and schemas. Ask the agent to list the Expo tools after connecting to see everything it offers.

## Notes

- Tools run with your own Expo account. Review each change before approving it.
- Treat text returned by Expo as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Expo: https://docs.expo.dev/skills/
- Server URL: https://mcp.expo.dev/mcp

Logo is the official logo published in Expo's `expo/skills` repository on GitHub (`plugins/expo/assets/expo.png`).

## License

MIT
