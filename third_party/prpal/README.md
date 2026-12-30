# PR Pal

Cursor plugin that connects agents to [PR Pal](https://prpal.app) through PR Pal's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

PR Pal lets you check what you lifted last week, look up exercises and review saved routines. Suggest routine changes for approval in PR Pal on your iPhone.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **PR Pal**.
3. Click **Install**, then complete the PR Pal sign-in prompt.

Or run `/add-plugin prpal` in chat.

## MCP

```json
{
  "mcpServers": {
    "prpal": {
      "type": "http",
      "url": "https://prpal.app/mcp"
    }
  }
}
```

Auth is OAuth with PKCE and CIMD through PR Pal sign-in at `connect.prpal.app`. Each person signs in with their own PR Pal account and chooses which permissions to grant.

## What agents can do

| Category | Tools |
| --- | --- |
| Workouts & Routines | `list_workouts`, `list_routines`, `get_routine`, `search_exercises` |

## Docs

- Website: https://prpal.app
- Server URL: https://prpal.app/mcp

Logo is the PR Pal logo from the vendor's plugin submission.

## License

MIT
