# Apitally

Cursor plugin that connects agents to [Apitally](https://apitally.io) through Apitally's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

API analytics, request logs, and monitoring: track API usage and adoption; analyze errors and performance; inspect individual API requests with payloads, application logs, and traces; and manage uptime checks and alerts.

## Install

In Cursor, open **Settings -> Plugins**, search for **Apitally**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin apitally
```

## MCP

```json
{
  "mcpServers": {
    "apitally": {
      "type": "http",
      "url": "https://mcp.apitally.io/mcp"
    }
  }
}
```

Apitally uses OAuth with dynamic client registration and Client ID Metadata Documents (CIMD), so there is no client ID or API key to configure. Each person signs in with their own Apitally account.

## What agents can do

### Teams and Apps

| Tool | Description |
| --- | --- |
| `list_teams` | List teams |
| `list_apps` | List apps |
| `list_endpoints` | List API endpoints |
| `list_write_tokens` | List write tokens |
| `list_annotations` | List annotations |

### Consumers

| Tool | Description |
| --- | --- |
| `list_consumers` | List API consumers |
| `list_consumer_groups` | List API consumer groups |

### Metrics and Resource Usage

| Tool | Description |
| --- | --- |
| `get_metrics` | Get API metrics |
| `get_resource_usage` | Get resource usage |

### Requests, Logs, and Traces

| Tool | Description |
| --- | --- |
| `search_request_logs` | Search request logs |
| `get_request` | Get an individual API request |
| `search_application_logs` | Search application logs |
| `search_spans` | Search trace spans |
| `get_trace` | Get a trace |

### Errors

| Tool | Description |
| --- | --- |
| `list_errors` | List errors |
| `get_error` | Get an error |

### Uptime and Alerts

| Tool | Description |
| --- | --- |
| `get_uptime` | Get uptime data |
| `list_alerts` | List alerts |
| `list_alert_rules` | List alert rules |

## Docs

- Website: https://apitally.io
- MCP Server URL: https://mcp.apitally.io/mcp

Logo is the Apitally logo from the vendor's plugin submission.

## License

MIT
