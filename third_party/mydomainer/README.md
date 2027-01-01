# Mydomainer

Cursor plugin that connects agents to [Mydomainer](https://mydomainer.com) through Mydomainer's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your clients' domains: expiry dates, DNS and its history with steps to go back, website, SSL certificates and email security, from Mydomainer's daily checks. Read only: it can't add, change or delete anything, and sees only the one workspace picked at sign-in. For owners and admins of a Mydomainer workspace.

## Install

Open Cursor Settings -> Plugins, search for **Mydomainer**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin mydomainer`.

## MCP

```json
{
  "mcpServers": {
    "mydomainer": {
      "type": "http",
      "url": "https://api.mydomainer.com/mcp"
    }
  }
}
```

Mydomainer supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Mydomainer workspace account.

## What agents can do

| Tool |
| --- |
| `get_dns_records` |
| `get_dns_restore_steps` |
| `get_domain` |
| `get_workspace` |
| `list_clients` |
| `list_dns_versions` |
| `list_domains` |

## Docs

- Website: https://mydomainer.com
- MCP Server URL: `https://api.mydomainer.com/mcp`
- Privacy policy: https://mydomainer.com/privacy

Logo is the Mydomainer logo from the vendor's plugin submission.

## License

MIT

The Mydomainer name and logo in third_party/mydomainer are trademarks of YPC AB and are not covered by the MIT license.
