# Celerk

Cursor plugin that connects agents to [Celerk](https://celerk.com/en) through Celerk's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Celerk is a decision workspace for product leaders. Connect your own Celerk account to ask about your tasks, decisions, meetings, open questions and notes, and to get daily or weekly overviews. You can also add tasks, meetings, questions and notes, save decisions as drafts, update tasks and record answers. The connector is free to install and has no payment or purchase tools. It requires an approved, paid Celerk account; Celerk has no free plan. It cannot delete records or send email or invitations.

## Install

Open Cursor Settings -> Plugins, search for **Celerk**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin celerk
```

## MCP

```json
{
  "mcpServers": {
    "celerk": {
      "type": "http",
      "url": "https://mcp.celerk.com/directory/mcp"
    }
  }
}
```

Celerk requires OAuth sign-in with a Celerk account.

## What agents can do

### Overview and search

| Tool | Description |
| --- | --- |
| `celerk_context` | Show the connected account, the current time, and the scopes records can be saved in. |
| `daily_overview` | Get today's meetings, tasks that are due or overdue, open questions, and draft decisions. |
| `period_overview` | Get records changed between two dates and the meetings held on those days. |
| `search` | Search tasks, decisions, meetings, questions, notes, knowledge items, and documents. |
| `fetch` | Get the full text of one record found with search. |

### Tasks

| Tool | Description |
| --- | --- |
| `list_tasks` | List tasks, newest first. |
| `create_task` | Add a new task. |
| `update_task` | Change the given fields of a task, complete it, or reopen it. |

### Meetings

| Tool | Description |
| --- | --- |
| `list_meetings` | List meetings by date range or words. |
| `get_meeting` | Get one meeting's agenda, minutes, participants, linked records, and what is still open. |
| `create_meeting` | Add a meeting to Celerk. It does not send invitations. |
| `add_meeting_note` | Add a note to a meeting. Existing notes stay as they are. |

### Decisions, questions and notes

| Tool | Description |
| --- | --- |
| `list_decisions` | List draft and final decisions. |
| `create_decision` | Add a decision as a draft for you to mark as decided in Celerk. |
| `list_questions` | List questions, by default only the ones still waiting for an answer. |
| `create_question` | Add a question that is waiting for an answer. |
| `answer_question` | Save the answer and close the question. An earlier answer is replaced. |
| `create_note` | Save a new note. |

## Docs

- Website: https://celerk.com/en
- MCP server: https://mcp.celerk.com/directory/mcp

Logo is the Celerk logo from the vendor's plugin submission.

## License

MIT
