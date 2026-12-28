# AiApply

Cursor plugin that connects agents to [AiApply](https://aiapply.co) through AiApply's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Job search with AiApply: find jobs, review matches, track applications, and set up Auto Apply from chat. Apply for jobs only after your explicit confirmation.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **AiApply**.
3. Click **Install**, then complete the AiApply sign-in prompt.

Or run `/add-plugin aiapply` in chat.

## MCP

```json
{
  "mcpServers": {
    "aiapply": {
      "type": "http",
      "url": "https://aiapply.co/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through AiApply sign-in at `aiapply.co`. AiApply supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own AiApply account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `search_jobs`, `list_review_jobs`, `list_applications`, `preview_application`, `get_auto_apply_preferences`, `open_auto_apply_preferences`, `list_unread_mail`, `apply_to_job`, `submit_application`, `pause_resume_applications`, `get_credits_summary`, `get_setup_status`, `add_resume`, `save_auto_apply_setup` |

## Docs

- Website: https://aiapply.co
- Server URL: https://aiapply.co/mcp

Logo is the AiApply logo from the vendor's plugin submission.

## License

MIT
