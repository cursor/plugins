# Primed Systems

Cursor plugin that connects agents to [Primed Systems](https://primed.so) through Primed Systems's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check whether AI crawlers can reach and read your website. You get a score out of 100, a pass, warn or fail result for each check with the evidence quoted from the site, and up to five fixes in order of impact. Works without an account.

## Install

In Cursor, open **Settings -> Plugins**, search for **Primed Systems**, click **Install**, and complete the sign-in prompt if one appears.

Or install via command:

```
/add-plugin primed-systems
```

## MCP

```json
{
  "mcpServers": {
    "primed-systems": {
      "type": "http",
      "url": "https://audit.primed.so/mcp"
    }
  }
}
```

Primed Systems supports anonymous read-only checks as well as OAuth 2.0 with dynamic client registration and Client ID Metadata Documents (CIMD) for saving audits to your account, so there is no client ID or API key to configure.

## What agents can do

### Checks and Diagnostics

| Tool | Description |
| --- | --- |
| `check_ai_visibility` | Check whether AI crawlers can reach and read a public website, with a score and suggested fixes |
| `run_ops_diagnostic` | Estimate the weekly hours a team could get back from repetitive work, based on six multiple-choice answers |

### Saved Audits

| Tool | Description |
| --- | --- |
| `save_audit` | Save a finished check to your account and get a private link to the web version and PDF fix sheet; requires sign-in |
| `list_my_audits` | List your saved checks, newest first, with the site, date, and score; requires sign-in |
| `get_saved_audit` | Get the full result of a saved check by its ID; requires sign-in |

## Docs

- Website: https://primed.so
- MCP Server URL: https://audit.primed.so/mcp

Logo is the Primed Systems logo from the vendor's plugin submission.

## License

MIT
