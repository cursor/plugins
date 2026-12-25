# GanttMaster

Cursor plugin that connects agents to [GanttMaster](https://ganttmaster.com) through GanttMaster's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

GanttMaster is an AI-native project management platform that enables AI agents to plan, manage, and analyze real projects through natural language. Create project schedules, manage tasks and subtasks, configure dependencies, assign team members, track budgets and expenses, assess risks, analyze critical paths, and generate actionable progress reports. Built on MCP with secure OAuth authentication, granular project permissions, and human approval for team invitations, GanttMaster turns AI assistants into active project management collaborators.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **GanttMaster**.
3. Click **Install**, then complete the GanttMaster sign-in prompt.

Or run `/add-plugin ganttmaster` in chat.

## MCP

```json
{
  "mcpServers": {
    "ganttmaster": {
      "type": "http",
      "url": "https://ganttmaster.com/mcp"
    }
  }
}
```

GanttMaster uses OAuth with client metadata discovery, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Category | Tools |
| --- | --- |
| Projects | `list_projects`, `get_project`, `get_project_context`, `create_project` |
| Tasks | `list_tasks`, `create_task`, `update_task`, `delete_task`, `assign_task` |
| Subtasks | `list_subtasks`, `create_subtask`, `update_subtask`, `delete_subtask`, `assign_subtask` |
| Dependencies and schedule | `list_dependencies`, `create_dependency`, `delete_dependency`, `get_critical_path`, `analyze_schedule` |
| Team and invitations | `list_project_members`, `invite_project_member`, `list_pending_invitations`, `complete_project_invitations`, `cancel_project_invitation`, `analyze_workload` |
| Budget and expenses | `get_budget`, `update_budget`, `analyze_budget`, `list_expenses`, `create_expense`, `update_expense`, `delete_expense`, `list_expense_categories`, `create_expense_category` |
| Risks | `list_risks`, `create_risk`, `update_risk`, `delete_risk`, `analyze_risks`, `list_risk_categories`, `create_risk_category` |
| Reports and insights | `get_project_health`, `get_project_recommendations`, `get_progress_report`, `get_status_report` |
| Server info | `ganttmaster_info` |

## Docs

- Website: https://ganttmaster.com
- Server URL: https://ganttmaster.com/mcp

Logo is the GanttMaster logo from the vendor's plugin submission.

## License

MIT
