# Mitti MCP

Cursor plugin that connects agents to [Mitti](https://mitti.com/) through Mitti's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect to Mitti to take action such as viewing Actions, reading Inspections, or interrogate permissions.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Mitti MCP**.
3. Click **Install**, then complete the Mitti sign-in prompt.

Or run `/add-plugin mitti` in chat.

## MCP

```json
{
  "mcpServers": {
    "mitti": {
      "type": "http",
      "url": "https://mcp.mitti.com/mcp"
    }
  }
}
```

Mitti supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Mitti account.

## What agents can do

| Area | What it does |
| --- | --- |
| Issues | Search, read, and raise workplace issues in Mitti (including `issues_search`) |
| Actions | View, track, and manage corrective actions across teams and sites |
| Inspections | Read and query inspection records, templates, and findings |
| Users & Permissions | List users and inspect account roles and permissions |

## Docs

- Website: https://mitti.com/
- Server URL: https://mcp.mitti.com/mcp

Logo is the Mitti logo from the vendor's plugin submission.

## License

MIT
