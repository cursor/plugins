# Buildy

Cursor plugin that connects agents to [Buildy](https://www.buildy.ai) through Buildy's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Buildy is an AI builder for websites, web apps, online stores, and sales funnels, with marketing, CRM, email, SMS, and phone tools around them. Its MCP server connects the agent to your Buildy account so it can start projects, pass change requests to the Buildy agent, open previews, and publish.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Buildy**.
3. Click **Install**, then sign in with your own Buildy account and approve access.

Or run `/add-plugin buildy` in chat.

In Grok Bot, open **Settings → Plugins**, install **Buildy**, and complete the same Buildy sign-in.

## MCP

```json
{
  "mcpServers": {
    "buildy": {
      "type": "http",
      "url": "https://www.buildy.ai/api/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. Buildy uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for Buildy sign-in when the plugin connects, and each user signs in with their own Buildy account. If you do not have a Buildy account yet, you can create one during sign-in.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Tools |
| --- | --- |
| New projects | `create_website`, `create_online_store`, `create_web_app`, `create_sales_funnel` |
| Projects | `list_projects`, `get_project`, `get_project_status`, `get_conversation_history` |
| Changes | `update_project` |
| Preview and publish | `wake_preview`, `publish_project` |
| Product info | `get_buildy_capabilities` |

This list comes from the skill in Buildy's official [Claude plugin](https://github.com/buildyai/buildy-claude-plugin). The hosted server listed 14 tools when this plugin was added.

## Notes

- `update_project` hands your request to the normal Buildy agent, which can do anything Buildy's own chat can, including marketing, email, SMS, and phone features, within your account's access, billing, and existing confirmations.
- Creating and changing projects uses your account's AI allowance, and `wake_preview` uses runtime resources. Some features also need a paid plan, purchased resources such as a domain or phone number, or advertising budget.
- `publish_project` puts the site live. Ask for it only when you want to publish, and wait for the result before sharing the live URL.
- Revoke access by disconnecting the plugin, or in Buildy.

## Docs

- Buildy MCP: https://www.buildy.ai/mcp
- Buildy support: https://docs.buildy.ai
- Buildy for agents (llms.txt): https://www.buildy.ai/llms.txt
- Server URL: https://www.buildy.ai/api/mcp

Logo is Buildy's official icon, published in Buildy's `buildyai/buildy-claude-plugin` repository on GitHub (`.claude-plugin/icon.png`), resized to 256×256.

## License

MIT
