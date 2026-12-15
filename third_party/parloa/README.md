# Parloa

Cursor plugin that connects agents to [Parloa](https://www.parloa.com) through Parloa's remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Review and change Parloa AI agents in plain language: read and edit agent prompts and configuration, compare versions, run simulations and evaluations, and work with integrations, channels, and knowledge.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Parloa**.
3. Click **Install**, then complete the Parloa sign-in prompt.

Or run `/add-plugin parloa` in chat.

## MCP

```json
{
  "mcpServers": {
    "parloa": {
      "type": "http",
      "url": "https://mcp.parloa.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Parloa sign-in (SSO). Parloa supports dynamic client registration, so there is no client ID, secret, or API key to configure. Each person signs in as themselves, so tool calls can only do what that person is already permitted to do in Parloa.

The server is the source of truth for tool names and schemas. Available tools depend on your organization, plan, and permissions.

## Notes

- You need a Parloa account. Learn more at https://www.parloa.com.
- MCP access is read-only by default. A Parloa admin has to turn on write access before agents can make changes.
- Agent configuration changes are previewed and saved as drafts. Publishing and deployment stay separate actions in Parloa.

## Docs

- Parloa MCP announcement: https://www.parloa.com/blog/build-agents-your-way-introducing-parloa-s-agent-management-api-sdk-cli-and-mcp/
- Parloa docs: https://docs.parloa.com
- Server URL: https://mcp.parloa.com/mcp

Logo is Parloa's mark, the site icon published on parloa.com.

## License

MIT
