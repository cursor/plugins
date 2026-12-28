# Rush

Cursor plugin that connects agents to [Rush](https://getrush.ai/?utm_source=cursor-marketplace) through Rush's hosted remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Hand a task to a cloud agent: it works in its own sandbox, with an optional connected GitHub repository, and returns a pull request, a report, files or an answer. Review a PR, fix a bug, write tests, or run several tasks at once while you keep working.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Rush**.
3. Click **Install**, then complete the Rush sign-in prompt.

Or run `/add-plugin rush` in chat.

## MCP

```json
{
  "mcpServers": {
    "rush": {
      "type": "http",
      "url": "https://api.phoenix.so/mcp"
    }
  }
}
```

Auth is OAuth 2.1 against Rush (dynamic client registration with PKCE). Cursor prompts for Rush sign-in when the plugin connects; there is no API key or client ID to configure.

## Before you connect

You need a Rush account. A new account gets $1 of free usage; after that, runs are paid from prepaid credits.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Runs | Start a run with a task, an agent and an optional repository; wait for one or more runs; reply to a run that needs input; stop a run |
| Results | Read a run's answer, pull request, files and cost |
| Setup | List the models, repositories, Projects, saved agents and connections the account can use |

The hosted server is the source of truth for tool names and schemas.

## Notes

- Runs execute in Rush's cloud, under the Rush account that signs in, and are billed to it.
- Rush hosts the server itself; this plugin does not wrap a local stdio server.
- Revoke access at any time by removing the connection in Cursor or signing out of Rush.

## Docs

- Rush MCP server: https://getrush.ai/docs/concepts/mcp-server/?utm_source=cursor-marketplace
- Source of Rush's client plugins: https://github.com/phnx-labs/rush-mcp
- Server URL: https://api.phoenix.so/mcp

Logo is Rush's official mark, from the `phnx-labs/rush-mcp` repository.

## License

MIT
