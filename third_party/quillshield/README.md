# QuillShield

Cursor plugin that connects agents to [QuillShield](https://shield.quillaudits.com) through QuillShield's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

QuillShield audits the security of your Solidity contracts from the chat. It is an AI security auditor made by QuillAudits. Give it a git repository and it returns a fixed price. Say yes and it runs the full audit, shows the progress and brings back the report. Each finding comes with the exact lines, the impact, a recommended fix and a proof of concept. The connector and every quote are free. Audits are a paid QuillShield service, paid from your prepaid credit only after you confirm the price. For Foundry projects, and Hardhat projects with a five line foundry.toml.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **QuillShield**.
3. Click **Install**, then complete the QuillShield sign-in prompt.

Or run `/add-plugin quillshield` in chat.

## MCP

```json
{
  "mcpServers": {
    "quillshield": {
      "type": "http",
      "url": "https://shield.quillaudits.com/mcp"
    }
  }
}
```

QuillShield uses OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own QuillShield account.

## What agents can do

The server exposes 19 tools:

| Category | Tools |
| --- | --- |
| Projects and versions | `list_projects`, `list_versions` |
| Quotes and coupons | `create_quote`, `get_quote`, `list_quotes`, `apply_coupon`, `remove_coupon` |
| Payments and orders | `pay_quote`, `get_wallet`, `get_order`, `list_orders` |
| Audits | `submit_audit`, `start_audit`, `watch_audit`, `get_audit`, `list_audits`, `cancel_audit` |
| Findings and reports | `list_findings`, `get_report` |

## Docs

- Website: https://shield.quillaudits.com
- Server URL: https://shield.quillaudits.com/mcp

Logo is the QuillShield logo from the vendor's plugin submission.

## License

MIT
