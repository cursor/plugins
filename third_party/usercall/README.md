# usercall

Cursor plugin that connects agents to [usercall](https://www.usercall.co) through usercall's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run voice and text interviews with real users from Cursor. Find out why users churn or get stuck. Get themes and real quotes back.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **usercall**.
3. Click **Install**, then complete the usercall sign-in prompt.

Or run `/add-plugin usercall` in chat.

## MCP

```json
{
  "mcpServers": {
    "usercall": {
      "type": "http",
      "url": "https://mcp.usercall.co"
    }
  }
}
```

Auth is OAuth with PKCE through usercall sign-in at `mcp.usercall.co`. usercall supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own usercall account. No API key needed.

## What agents can do

| Category | Tools |
| --- | --- |
| Studies | `create_study`, `update_study`, `list_studies`, `get_study_status`, `get_study_results`, `simulate_interview`, `review_study`, `delete_study` |
| Research triggers | `get_trigger_capabilities`, `get_trigger_sdk_setup`, `list_trigger_events`, `get_trigger_event_schema`, `create_research_trigger`, `list_research_triggers`, `get_research_trigger`, `update_research_trigger`, `delete_research_trigger` |

## Docs

- Website: https://www.usercall.co
- Docs: https://app.usercall.co/docs/mcp
- Server URL: https://mcp.usercall.co

Logo is the usercall logo from the vendor's plugin submission.

## License

MIT
