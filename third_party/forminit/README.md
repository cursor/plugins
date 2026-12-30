# Forminit

Cursor plugin that connects agents to [Forminit](https://forminit.com) through Forminit's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

The form backend for websites, apps and AI agents. Connect your forms to Forminit to collect and store submissions, accept file uploads and automate workflows without building your own backend. Get email notifications, send personalised autoresponses and route submissions to Slack, Google Sheets or webhooks. Ask Grok to show your latest submissions or check their delivery logs.

## Install

In Cursor, open **Settings -> Plugins**, search for **Forminit**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin forminit`.

## MCP

```json
{
  "mcpServers": {
    "forminit": {
      "type": "http",
      "url": "https://api.forminit.com/mcp"
    }
  }
}
```

Forminit supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | Tools |
| --- | --- |
| Read & List | `forminit_check_form`, `forminit_get_form`, `forminit_get_form_activity`, `forminit_get_integration_guide`, `forminit_get_submission`, `forminit_get_submission_stats`, `forminit_get_workflow`, `forminit_get_workflow_fields`, `forminit_list_forms`, `forminit_list_submissions`, `forminit_list_workspace_members`, `forminit_list_workspaces` |
| Write & Manage | `forminit_add_submission_note`, `forminit_create_form`, `forminit_create_integration`, `forminit_create_workspace`, `forminit_empty_trash`, `forminit_publish_workflow`, `forminit_set_allowed_domains`, `forminit_trash_submissions`, `forminit_update_form`, `forminit_update_submissions` |

## Docs

- Website: https://forminit.com
- MCP server: https://api.forminit.com/mcp

Logo is the Forminit logo from the vendor's plugin submission.

## License

MIT
