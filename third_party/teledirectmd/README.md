# TeleDirectMD

Cursor plugin that connects agents to [TeleDirectMD](https://teledirectmd.com) through TeleDirectMD's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Physician-written health guides from TeleDirectMD, each written and reviewed by Parth Bhavsar, MD, a board-certified family medicine physician, with cited sources and a review date. Ask about common conditions such as UTIs, sinus infections, shingles or travel health to get the guide's summary, when to seek care, its sources and a link, or check which US states TeleDirectMD serves. Free, read-only and no sign-in; the tools never take symptoms or personal details. Educational only, not medical advice. For an emergency, call 911.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **TeleDirectMD**.
3. Click **Install**.

Or run `/add-plugin teledirectmd` in chat.

## MCP

```json
{
  "mcpServers": {
    "teledirectmd": {
      "type": "http",
      "url": "https://mcp.teledirectmd.com/guides/mcp"
    }
  }
}
```

No sign-in or API key is required. TeleDirectMD's MCP server is public and read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Health Guides | `list_health_guides`, `get_health_guide` |
| Coverage | `check_state_coverage` |

## Docs

- Website: https://teledirectmd.com
- Server URL: https://mcp.teledirectmd.com/guides/mcp

Logo is the TeleDirectMD logo from the vendor's plugin submission.

## License

MIT
