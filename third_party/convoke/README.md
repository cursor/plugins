# Convoke

Cursor plugin that connects agents to [Convoke](https://platform.convoke.bio/) through Convoke's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Convoke gives your agent access to an up-to-date biopharma intelligence database of drug development programs, their clinical trials and upcoming catalysts.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Convoke** and click Install.
3. Complete the Convoke sign-in prompt.

Or run `/add-plugin convoke`.

## MCP

```json
{
  "mcpServers": {
    "convoke": {
      "type": "http",
      "url": "https://mcp.convoke.bio/mcp"
    }
  }
}
```

Convoke supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Drug programs | Look up drug development programs by indication, phase and other filters | `get_drug_programs` |
| Monitors | List monitors, read one monitor, its runs and its findings | `list_monitors`, `get_monitor`, `list_monitor_runs`, `get_monitor_findings` |

## Docs

- Website: https://platform.convoke.bio/
- Server URL: https://mcp.convoke.bio/mcp

Logo is the Convoke logo from the vendor's plugin submission.

## License

MIT
