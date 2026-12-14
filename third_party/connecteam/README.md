# Connecteam

Cursor plugin that connects agents to [Connecteam](https://connecteam.com) through Connecteam's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connecteam is the employee management app built for deskless teams. More than 100,000 businesses of all sizes worldwide use it to schedule shifts, track hours, communicate with employees, and much more, all in one app.

Connect your account and ask Grok about your team in your own words. See who's off next week, get a breakdown of hours by employee, or find out who clocked out today without submitting their daily checklist. Grok can combine several reads in one answer.

Only Connecteam account owners can connect the plugin. It's read-only and can't create, change, or delete anything in Connecteam. It uses your existing Connecteam permissions, so it can only access information you already see.

Sign in with your Connecteam account and approve access. You can disconnect at any time.

## Example prompts

- Is anyone scheduled to work next week while they're on approved time off?
- Who worked overtime last week, and how many extra hours did each person work?
- Which tasks are overdue, and who are they assigned to?

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Connecteam**.
3. Click **Install**, then complete the Connecteam sign-in prompt.

Or run `/add-plugin connecteam` in chat.

## MCP

```json
{
  "mcpServers": {
    "connecteam": {
      "type": "http",
      "url": "https://mcp.connecteam.com/mcp"
    }
  }
}
```

Auth is OAuth through Connecteam sign-in with dynamic client registration, so there is no client ID, client secret, or API key to configure. Each person signs in with their own Connecteam admin account, and tool calls run read-only with that admin's permissions.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Scheduling and shifts | Check who is working today or this week, find open shifts, and inspect unconfirmed shifts |
| Time clock and timesheets | Query employee hours and timesheets |
| Time off | Check time-off requests and balances |
| Operations and people | Read tasks, forms, and people directory details |

This summary comes from Connecteam's plugin submission; the server is the source of truth for tool names and schemas, and available data depends on the signed-in admin's Connecteam permissions.

## Docs

- Website: https://connecteam.com
- Support: support@connecteam.com
- Server URL: https://mcp.connecteam.com/mcp

Logo is the Connecteam logo provided by Connecteam.

## License

MIT
