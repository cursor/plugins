# NeetoDesk

Cursor plugin that connects agents to [NeetoDesk](https://www.neeto.com/neetodesk/mcp) through NeetoDesk's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Triage tickets, catch up on conversations, and draft replies by asking your AI assistant.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **NeetoDesk**.
3. Click **Install**, then complete the NeetoDesk sign-in prompt.

Or run `/add-plugin neetodesk` in chat.

## MCP

```json
{
  "mcpServers": {
    "neetodesk": {
      "type": "http",
      "url": "https://connect.neetodesk.com/mcp/messages"
    }
  }
}
```

Auth is OAuth through NeetoDesk sign-in. NeetoDesk supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NeetoDesk account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `CreateAttachmentUpload`, `CreateCustomer`, `CreateField`, `CreateTeamMember`, `CreateTicket`, `CreateTicketComment`, `CreateTicketDraft`, `DeleteField`, `DeleteTeamMember`, `ExplainTicketThreading`, `fetch`, `GetAgentReports`, `GetAttachment`, `GetAutomationRule`, `GetCustomer`, `GetEmailSettings`, `GetField`, `GetGroupReports`, `GetMailboxHealth`, `GetSlaPolicy`, `GetSurveyReports`, `GetTeamMember`, `GetTeamMemberAccess`, `GetTicket`, `GetTicketComment`, `GetTicketReports`, `GetTicketSla`, `GetTicketStatus`, `GetTicketTimeSeriesReport`, `GetWorkspaceLimits`, `ListAutomationRules`, `ListCustomers`, `ListFields`, `ListForms`, `ListInboundEmails`, `ListIntegrations`, `ListTeamMembers`, `ListTicketComments`, `ListTicketRuleRuns`, `ListTickets`, `ListWorkspaces`, `ReportFeedback`, `search`, `SetAutomationRuleStatus`, `UpdateAutomationRuleTiming`, `UpdateEmailSettings`, `UpdateField`, `UpdateTeamMember`, `UpdateTicket`, `UploadAttachment`, `VerifySendingDomain`, `WhoGetsNotified` |

## Docs

- Website: https://www.neeto.com/neetodesk/mcp
- Server URL: https://connect.neetodesk.com/mcp/messages

Logo is the NeetoDesk logo from the vendor's plugin submission.

## License

MIT
