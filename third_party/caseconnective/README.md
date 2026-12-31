# Caseconnective

Cursor plugin that connects agents to [Caseconnective](https://www.caseconnective.com/?utm_source=grok&utm_medium=ai_listing) through Caseconnective's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Caseconnective is a CRM built around your own data: find people, places and programs, run your saved reports, and add people, tasks and notes.

## Install

Open Cursor Settings -> Plugins, search for **Caseconnective**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin caseconnective
```

## MCP

```json
{
  "mcpServers": {
    "caseconnective": {
      "type": "http",
      "url": "https://www.caseconnective.com/api/mcp"
    }
  }
}
```

Caseconnective requires OAuth sign-in with a Caseconnective account.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_records` | Search people, properties, programs, tasks, and forms. |
| `get_record` | Open one customer, lead, property, program, or task. |
| `list_program_records` | List the records in a program, optionally filtered by stage. |
| `run_saved_report` | List your saved reports or run one. |
| `my_tasks` | List your open tasks, earliest due first. |
| `count_records` | Count people, cases, properties, tasks, or visits by group, such as owner or month. |
| `properties_in_hail` | Find which of your properties were hit by hail on a given storm day. |
| `hail_history` | Look up hail storm days since 2024 for a location. |
| `flood_and_disasters` | Check the FEMA flood zone for a location and recent federal disaster declarations in its county. |
| `add_person` | Add a new lead. |
| `add_task` | Add a task for yourself, on its own or linked to a person or case. |
| `add_note` | Add an internal note to a person or case. |
| `update_my_task` | Mark one of your open tasks done or change its due date. |

## Docs

- Website: https://www.caseconnective.com/?utm_source=grok&utm_medium=ai_listing
- MCP server: https://www.caseconnective.com/api/mcp

Logo is the Caseconnective logo provided by Caseconnective.

## License

MIT
