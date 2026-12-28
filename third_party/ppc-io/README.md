# PPC.io

Cursor plugin that connects agents to [PPC.io](https://ppc.io/postclick) through PPC.io's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Postclick audits the landing page your ads send people to and tells you what to change on it. Ask what to fix first, whether the page matches its ad, what makes buyers hesitate, or for new copy you can paste. Each answer comes from a Postclick audit and links back to the evidence. Connect your Postclick account to start a new audit or build a better version of the page as one HTML file you own. Built by PPC.io, a Google Ads agency.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **PPC.io**.
3. Click **Install**, then complete the PPC.io sign-in prompt.

Or run `/add-plugin ppc-io` in chat.

## MCP

```json
{
  "mcpServers": {
    "ppc-io": {
      "type": "http",
      "url": "https://mcp.ppc.io"
    }
  }
}
```

Auth is OAuth with PKCE through PPC.io sign-in at `mcp.ppc.io`. PPC.io supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own PPC.io account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `list_skills`, `get_skill`, `capture_page`, `find_competitors`, `check_updates`, `list_cro_skills`, `run_cro_skill`, `check_balance`, `get_audit`, `get_audit_report`, `get_competitors`, `ask_audit`, `get_concepts`, `get_build`, `share_page`, `export_page`, `describe`, `search`, `fetch`, `get_asset`, `publish_page`, `save_note`, `get_notes` |

## Docs

- Website: https://ppc.io/postclick
- Server URL: https://mcp.ppc.io

Logo is the PPC.io logo from the vendor's plugin submission.

## License

MIT
