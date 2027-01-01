# Guestar

Cursor plugin that connects agents to [Guestar](https://guestar.ai/get-found) through Guestar's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Scores any small business website from 0 to 100 on how easily search engines, AI assistants and customers can find, read and contact it, and lists the fixes in plain English. The checks work with no account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Guestar**.
3. Click **Install**, then complete the Guestar sign-in prompt if you want to save and list reports under your own account.

Or run `/add-plugin guestar` in chat.

## MCP

```json
{
  "mcpServers": {
    "guestar": {
      "type": "http",
      "url": "https://tools.guestar.ai/mcp"
    }
  }
}
```

Guestar supports public read-only checks with no sign-in. It also supports OAuth with dynamic client registration (DCR) and Client ID Metadata Documents (CIMD) for saving and listing reports under your own account, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `check_findability` | Scores how easy a website is to find and contact, from 0 to 100, using 16 checks, including page title, search summary, machine-readable business details, link preview image and main heading. |
| `explain_finding` | Explains one findability check in plain English: what it looks for, why it matters to a small business, and the steps to fix it. check_id is one of the ids returned by check_findability. |
| `check_ai_search_readiness` | Reports how readable a website is for AI search assistants and search engines, including whether the page can be read, whether it asks not to be listed (noindex), and its robots.txt rules. |
| `get_found_report` | Starts a written Get Found report on a website and returns a report id and status. A report on the same site from the last 24 hours is reused instead of being written again. |
| `get_report` | Returns a written report started with get_found_report, or a check saved with save_report, by its id, with its status. Only reports belonging to the signed-in account are returned. |
| `save_report` | Runs check_findability on a website and saves the result to the signed-in account, returning its id. Requires sign-in. |
| `list_my_reports` | Lists the checks saved and the written reports started by the signed-in account, newest first, up to 50 of each. Requires sign-in. |
| `compare_with_competitor` | Runs check_findability on two websites and compares them check by check: both scores, the checks where each site passes and the other fails, and the checks both fail. Requires sign-in. |

## Docs

- Website: https://guestar.ai/get-found
- Server URL: https://tools.guestar.ai/mcp

Logo is the Guestar logo from the vendor's plugin submission.

## License

MIT
