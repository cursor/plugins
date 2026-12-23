# PerfectWeek

Cursor plugin that connects agents to [PerfectWeek](https://perfectweek.com) through PerfectWeek's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect your Perfect Week OS to manage quarterly goals, projects, Definition of Done outcomes, Top 3 daily tasks, habits, daily notes, resources, and your Harada Grid - plus run guided daily briefs and weekly reviews from chat.

## Install

Open **Cursor Settings -> Plugins**, search for **PerfectWeek**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin perfectweek` in chat.

## MCP

```json
{
  "mcpServers": {
    "perfectweek": {
      "type": "http",
      "url": "https://app.perfectweek.com/mcp"
    }
  }
}
```

PerfectWeek supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

### Goals, Projects, and Outcomes

| Tool | Description |
| --- | --- |
| `list_goals` | List quarterly goals |
| `get_goal` | Get details of a goal |
| `create_goal` | Create a new goal |
| `update_goal` | Update an existing goal |
| `delete_goal` | Delete a goal |
| `extend_goal_to_quarter` | Extend a goal to another quarter |
| `list_projects` | List projects |
| `get_project` | Get project details |
| `create_project` | Create a project |
| `update_project` | Update a project |
| `delete_project` | Delete a project |
| `list_project_outcomes` | List Definition of Done project outcomes |
| `get_project_outcome` | Get a project outcome |
| `create_project_outcome` | Create a project outcome |
| `update_project_outcome` | Update a project outcome |
| `delete_project_outcome` | Delete a project outcome |

### Tasks and Checklists

| Tool | Description |
| --- | --- |
| `list_tasks` | List tasks |
| `get_task` | Get task details |
| `create_task` | Create a task |
| `create_task_from_outcome` | Create a task linked to an outcome |
| `update_task` | Update a task |
| `complete_task` | Mark a task complete |
| `delete_task` | Delete a task |
| `star_task` | Star a task to Top 3 |
| `unstar_task` | Remove a task from Top 3 |
| `add_task_checklist_items` | Add checklist items to a task |
| `toggle_task_checklist_item` | Toggle a task checklist item |
| `delete_task_checklist_item` | Delete a task checklist item |

### Habits, Notes, Resources, Harada Grid, and Playbooks

| Tool | Description |
| --- | --- |
| `list_habits` | List habits |
| `create_habit` | Create a habit |
| `update_habit` | Update a habit |
| `toggle_habit` | Check or uncheck a habit |
| `delete_habit` | Delete a habit |
| `list_notes` | List daily notes |
| `create_note` | Create a note |
| `create_structured_notes` | Create structured notes |
| `update_note` | Update a note |
| `delete_note` | Delete a note |
| `list_resources` | List resources |
| `create_resource` | Create a resource |
| `update_resource` | Update a resource |
| `delete_resource` | Delete a resource |
| `get_harada_grid` | Read the Harada Grid |
| `update_harada_center` | Update the Harada Grid center goal |
| `update_harada_life_area` | Update a Harada Grid life area |
| `update_harada_cell` | Update a Harada Grid cell |
| `list_playbooks` | List available guided playbooks |
| `get_playbook` | Get a playbook definition |
| `run_playbook` | Run a guided playbook such as daily brief or weekly review |

## Docs

- Website: https://perfectweek.com
- MCP server: `https://app.perfectweek.com/mcp`

Logo is the PerfectWeek logo from the vendor's plugin submission.

## License

MIT
