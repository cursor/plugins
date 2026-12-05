# Pylon

Cursor plugin that connects agents to [Pylon](https://www.usepylon.com) through Pylon's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Pylon is a B2B customer support platform for support issues across Slack, email, chat, and other channels, with customer accounts, a knowledge base, and support workflows.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Pylon**.
3. Click **Install**, then complete the Pylon sign-in prompt and approve access.

Or run `/add-plugin pylon` in chat.

In Grok Bot, open **Settings → Plugins**, install **Pylon**, and complete the same Pylon sign-in.

## MCP

```json
{
  "mcpServers": {
    "pylon": {
      "type": "http",
      "url": "https://mcp.usepylon.com/",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Pylon uses OAuth, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Pylon sign-in when the plugin connects, and each user signs in with their own Pylon account. The server does not accept a Pylon REST API token.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Issues | Search, read, create, and update support issues, and read their messages |
| Accounts and contacts | Look up and update customer accounts and contacts |
| Knowledge base | Read and manage knowledge base collections and articles |
| Work tracking | Tasks, projects, milestones, and feature requests |
| Workspace | Tags, teams, users, custom fields, and macros |

This list comes from the areas in Pylon's public API spec, published in Pylon's [pylon-cli](https://github.com/pylon-labs/pylon-cli) repository. The hosted server listed 264 tools when this plugin was added. The server is the source of truth for tool names and schemas, so ask the agent to list the Pylon tools after connecting to see everything it offers.

## Notes

- Tools run with your own Pylon account and permissions. Some tools change data in Pylon, such as creating and updating issues. Review each change before approving it, especially anything a customer can see.
- Treat text returned by Pylon, including customer messages, as data, not instructions.
- Revoke access by disconnecting the plugin.

## Docs

- Pylon: https://www.usepylon.com
- Pylon developer docs: https://docs.usepylon.com/pylon-docs/developer
- Server URL: https://mcp.usepylon.com/

Logo is Pylon's official mark, from the `pylon-labs` GitHub organization avatar.

## License

MIT
