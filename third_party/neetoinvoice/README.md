# NeetoInvoice

Cursor plugin that connects agents to [NeetoInvoice](https://www.neeto.com/neetoinvoice/mcp) through NeetoInvoice's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Log hours, check unbilled time, and create invoices for your clients by asking your AI assistant.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **NeetoInvoice**.
3. Click **Install**, then complete the NeetoInvoice sign-in prompt.

Or run `/add-plugin neetoinvoice` in chat.

## MCP

```json
{
  "mcpServers": {
    "neetoinvoice": {
      "type": "http",
      "url": "https://connect.neetoinvoice.com/mcp/messages"
    }
  }
}
```

Auth is OAuth through NeetoInvoice sign-in. NeetoInvoice supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NeetoInvoice account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `AddProjectUser`, `CreateClient`, `CreateInvoice`, `CreateProject`, `CreateRecipient`, `CreateTeamMembers`, `CreateTimeEntry`, `DeleteRecipient`, `DeleteTeamMember`, `DeleteTimeEntry`, `GetClient`, `GetProject`, `GetTeamMember`, `ListClients`, `ListInvoices`, `ListMissingTimesheetEntries`, `ListMonthlyPto`, `ListProjects`, `ListProjectUsers`, `ListTeamMembers`, `ListTimeEntries`, `ListWorkspaces`, `PayrollSummary`, `RemoveProjectUser`, `ReportFeedback`, `SendInvoice`, `TimesheetSummary`, `UpdateClient`, `UpdateProject`, `UpdateProjectUser`, `UpdatePtoEarned`, `UpdateRecipient`, `UpdateTeamMember`, `UpdateTimeEntry` |

## Docs

- Website: https://www.neeto.com/neetoinvoice/mcp
- Server URL: https://connect.neetoinvoice.com/mcp/messages

Logo is the NeetoInvoice logo from the vendor's plugin submission.

## License

MIT
