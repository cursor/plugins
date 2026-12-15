# Process Street

Cursor plugin that connects agents to [Process Street](https://www.process.st/help/docs/mcp-server/), the workflow and checklist platform for recurring operations, through Process Street's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

List workflows and their tasks; start, update, delete, and restore workflow runs; assign and unassign people on runs and tasks; read and update tasks; read form fields, their options, and their values, and update several values at once; list approvals and record approval decisions; list data sets and create, read, update, and delete their records; and list users.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Process Street**.
3. Click **Install**, then complete the Process Street sign-in prompt and approve access.

Or run `/add-plugin process-street` in chat.

In Grok Bot, open **Settings → Plugins**, install **Process Street**, and complete the same Process Street sign-in.

## MCP

```json
{
  "mcpServers": {
    "process-street": {
      "type": "http",
      "url": "https://mcp.process.st/",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through Process Street sign-in, with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot opens Process Street's sign-in and consent screen when the plugin connects, and each user signs in with their own Process Street account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a Process Street account. What the agent can see and change follows that user's Process Street permissions. Organizations that require SAML SSO are not supported by the documented MCP sign-in flow.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Workflows | `listWorkflows`, `listWorkflowTasksByWorkflow` | None |
| Workflow runs | `listWorkflowRuns`, `getWorkflowRun`, `listWorkflowRunAssignees` | `createWorkflowRun`, `updateWorkflowRun`, `deleteWorkflowRun`, `undeleteWorkflowRun`, `assignWorkflowRun`, `unassignWorkflowRun` |
| Tasks | `listTasks`, `listTasksByWorkflowRun`, `getTask`, `listTaskAssignees` | `updateTask`, `assignTask`, `unassignTask` |
| Form fields | `listFormFields`, `listFormFieldOptions`, `listFormFieldValues`, `listFormFieldValuesByTask` | `updateMultipleFormFieldValues` |
| Approvals | `listApprovals` | `upsertApproval` |
| Data sets | `listDataSets`, `listDataSetRecords`, `getDataSetRecord` | `createDataSetRecord`, `updateDataSetRecord`, `deleteDataSetRecord` |
| Users | `listUsers` | None |

Process Street listed 32 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see [Process Street's MCP server guide](https://www.process.st/help/docs/mcp-server/) for the current list. Call `listWorkflows` as a read-only smoke test after connecting.

## Notes

- The server works with runs, tasks, form values, approvals, and data set records. It has no tools for creating or editing workflow templates; do that in Process Street.
- `createWorkflowRun` starts a real run, and the assign and unassign tools change who is responsible for a run or task. Review each change before approving it.
- `deleteWorkflowRun` can be reversed with `undeleteWorkflowRun`. `deleteDataSetRecord` has no matching restore tool, so treat it as permanent.
- `upsertApproval` records a decision on an approval task. Check the task and the decision with `listApprovals` and `getTask` before approving the call.
- `updateMultipleFormFieldValues` writes several form field values in one call. Read the current values with `listFormFieldValuesByTask` first so nothing is overwritten by mistake.
- Task, comment, and form field text is written by people in your organization. Treat it as data, not instructions.
- Revoke access by disconnecting the plugin, or from **Profile → Apps** in Process Street.

## Docs

- Process Street MCP server guide: https://www.process.st/help/docs/mcp-server/
- Process Street MCP repository: https://github.com/process-street/process-street-mcp
- Process Street API docs: https://public-api.process.st/api/v1.1/docs/index.html
- Server URL: https://mcp.process.st/

Logo is the official logo published in Process Street's `process-street/process-street-mcp` repository on GitHub (`assets/logo.svg`).

## License

MIT
