# GoDaddy

Cursor plugin that connects agents to [GoDaddy](https://www.godaddy.com) through GoDaddy's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Brainstorm domain names, check availability and pricing in bulk, and get registration links — all from public domain data.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **GoDaddy**.
3. Click **Install**.

Or run `/add-plugin godaddy` in chat.

## MCP

```json
{
  "mcpServers": {
    "godaddy": {
      "type": "http",
      "url": "https://mcp.godaddy.com"
    }
  }
}
```

Cursor prompts you to sign in to GoDaddy when it connects. Review the permissions before granting access.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Availability | Check one or more domains at a time, with pricing and registration links when available |
| Suggestions | Generate alternative domain names from keywords or a business description |

The hosted runtime is the source of truth for tool names and schemas. Call `check_domain_availability` as a read-only smoke test after connecting.

## Notes

- Domain discovery uses public data. Protected tools require GoDaddy authorization to access account data, such as domains you own, or make changes.
- Keep tool confirmations enabled and explicitly approve purchases and account changes.
- Community `godaddy-mcp` packages that ask for `GODADDY_API_KEY` are unrelated third-party projects wrapping the REST API — this plugin uses GoDaddy's own hosted endpoint.

## Docs

- GoDaddy MCP server: https://developer.godaddy.com/en/docs/api-users/mcp
- Server URL: https://mcp.godaddy.com

Logo is GoDaddy's official mark, from the `godaddy` GitHub organization.

## License

MIT
