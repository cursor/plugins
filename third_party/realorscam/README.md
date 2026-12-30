# RealOrScam

Cursor plugin that connects agents to [RealOrScam](https://realorscam.ai) through RealOrScam's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check a link, text, email, or inbox batch and get a 0-100 risk score with evidence.

## Install

Open Cursor Settings -> Plugins, search for **RealOrScam**, and click **Install**. Or run:

```
/add-plugin realorscam
```

## MCP

```json
{
  "mcpServers": {
    "realorscam": {
      "type": "http",
      "url": "https://realorscam.ai/mcp"
    }
  }
}
```

RealOrScam is a public, read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `check_url` | Inspect a URL for scam or phishing risk using domain age, redirects, brand impersonation, threat feeds, and cluster matches. |
| `check_message` | Analyze a suspicious SMS, email, or social post and any embedded links. |
| `get_scam_cluster_stats` | Return live cluster statistics and recent threat patterns. |
| `check_email_batch` | Privacy-first scan of up to 50 unread email metadata objects. Flags likely scams for warn-or-label only and never deletes mail. Defaults to returning only scores of 75 or higher. |

## Docs

- Website: https://realorscam.ai
- MCP server URL: `https://realorscam.ai/mcp`

Logo is the RealOrScam logo from the vendor's plugin submission.

## License

MIT
