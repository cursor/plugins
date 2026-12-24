# sandbox.co

Cursor plugin that connects agents to [sandbox.co](https://sandbox.co) through sandbox.co's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Sandbox.co is the marketplace of growth plays for operators, founders, and go-to-market teams. Connect your Sandbox workspace via OAuth to discover proven growth plays, orient across active projects and open tasks, search and create CRM contacts and deals, read and update shared workspace context files (/brain, /docs), and review pending approvals. Agents operate; humans own: workspace scoping is enforced server-side on every call, and approvals, external sends, publishing, and purchases stay in human hands inside Sandbox.co (no payment or billing tools are exposed over MCP).

## Install

In Cursor, open **Settings -> Plugins**, search for **sandbox.co**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin sandbox-co`.

## MCP

```json
{
  "mcpServers": {
    "sandbox-co": {
      "type": "http",
      "url": "https://mcp.sandbox.co/directory"
    }
  }
}
```

sandbox.co supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `sandbox_approval_list` | sandbox approval list |
| `sandbox_contact_create` | sandbox contact create |
| `sandbox_contact_get` | sandbox contact get |
| `sandbox_contact_list` | sandbox contact list |
| `sandbox_deal_create` | sandbox deal create |
| `sandbox_deal_list` | sandbox deal list |
| `sandbox_orient` | sandbox orient |
| `sandbox_playbook_draft_get` | sandbox playbook draft get |
| `sandbox_playbook_get` | sandbox playbook get |
| `sandbox_playbook_mine` | sandbox playbook mine |
| `sandbox_playbook_search` | sandbox playbook search |
| `sandbox_project_create` | sandbox project create |
| `sandbox_project_list` | sandbox project list |
| `sandbox_task_comment` | sandbox task comment |
| `sandbox_task_create` | sandbox task create |
| `sandbox_task_list` | sandbox task list |
| `sandbox_task_update` | sandbox task update |
| `sandbox_workspace_file_edit` | sandbox workspace file edit |
| `sandbox_workspace_file_read` | sandbox workspace file read |
| `sandbox_workspace_file_write` | sandbox workspace file write |
| `sandbox_workspace_files_list` | sandbox workspace files list |
| `sandbox_workspace_list` | sandbox workspace list |
| `sandbox_workspace_select` | sandbox workspace select |

## Docs

- Website: https://sandbox.co
- MCP Server: https://mcp.sandbox.co/directory

Logo is the sandbox.co logo from the vendor's plugin submission.

## License

MIT
