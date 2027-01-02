# Opportify

Cursor plugin that connects agents to [Opportify](https://www.opportify.ai) through Opportify's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find fake sign-ups, fake leads, form spam and bad bots with one explainable risk score. The Opportify platform uses 100+ signals in seven groups: behavior in the form, device, velocity, content, location consistency, email, and IP and network.

Paste a sign-up, lead, email or IP address and see the score and the reasons. Check up to 500 emails or IPs per job and export to CSV or JSON.

Behavior and device signals come from our website script. No API key: sign in with your Opportify account. Results are advisory, you decide. Free to install; checks use your account's credits.

## Install

Open Cursor Settings -> Plugins, search for **Opportify**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin opportify
```

## MCP

```json
{
  "mcpServers": {
    "opportify": {
      "type": "http",
      "url": "https://mcp.opportify.ai/mcp"
    }
  }
}
```

Opportify requires OAuth sign-in with an Opportify account.

## What agents can do

### Single checks

| Tool | Description |
| --- | --- |
| `analyze_email` | Check one email address for format, domain health, deliverability, and whether it is disposable, free, or private, with an explainable risk score. |
| `analyze_ip` | Check one IPv4 or IPv6 address for connection type, location, network owner, and blocklist status, with an explainable risk score. |
| `analyze_fraud` | Check a sign-up, trial, lead, checkout, contact, subscription, or support submission for fraud and get one unified risk score with its main signals. |

### Batch checks

| Tool | Description |
| --- | --- |
| `submit_email_batch` | Start an Email Insights batch job for 1 to 500 email addresses. |
| `submit_ip_batch` | Start an IP Insights batch job for 1 to 500 IP addresses. |
| `get_batch_status` | Check the status and progress of a batch job. |

### Exports

| Tool | Description |
| --- | --- |
| `create_batch_export` | Start a CSV or JSON export from a completed batch job, with optional columns and filters. |
| `get_batch_export_status` | Check the status of an export, with its format, filters, and size. |

## Docs

- Website: https://www.opportify.ai
- MCP server: https://mcp.opportify.ai/mcp

Logo is the Opportify logo from the vendor's plugin submission.

## License

MIT
