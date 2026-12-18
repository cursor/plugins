# Tenured

Cursor plugin that connects agents to [Tenured](https://asktenured.com) through Tenured's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Tenured gives AI agents current, cited lessons and practitioner playbooks across product, design, marketing, sales, engineering, and video.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Tenured** and click Install.
3. Complete the Tenured sign-in prompt.

Or run `/add-plugin tenured`.

## MCP

```json
{
  "mcpServers": {
    "tenured": {
      "type": "http",
      "url": "https://asktenured.com/mcp"
    }
  }
}
```

Tenured uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Tenured account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Lessons and playbooks | Search for practitioner lessons and retrieve cited lesson content | `find_lessons`, `get_lessons` |
| Subject requests | Request coverage of a new subject | `request_subject` |
| Account | Check the signed-in account status | `account_status` |

## Docs

- Website: https://asktenured.com
- Server URL: https://asktenured.com/mcp

Logo is the Tenured logo from the vendor's plugin submission.

## License

MIT
