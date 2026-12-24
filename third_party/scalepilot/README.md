# ScalePilot

Cursor plugin that connects agents to [ScalePilot](https://scalepilothq.app) through ScalePilot's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search your ScalePilot Second Brain, contacts and deals. With approval, it updates contacts and lists and saves or deletes Second Brain notes.

## Install

In Cursor, open **Settings -> Plugins**, search for **ScalePilot**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin scalepilot
```

## MCP

```json
{
  "mcpServers": {
    "scalepilot": {
      "type": "http",
      "url": "https://scalepilothq.app/mcp"
    }
  }
}
```

ScalePilot supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own ScalePilot account.

## What agents can do

| Tool |
| --- |
| `add_task_comment` |
| `add_to_list` |
| `check_my_access` |
| `create_company` |
| `create_contact` |
| `create_contact_list` |
| `create_deal` |
| `create_task` |
| `deal_results` |
| `delete_my_memory_item` |
| `get_action_status` |
| `get_company` |
| `get_contact` |
| `get_deal` |
| `get_memory_item` |
| `get_task` |
| `list_companies` |
| `list_contact_lists` |
| `list_contacts` |
| `list_deals` |
| `list_my_memory` |
| `list_pipelines` |
| `list_tasks` |
| `list_workspaces` |
| `memory_briefing` |
| `move_deal` |
| `move_memory_item` |
| `move_task` |
| `preview_action` |
| `remove_from_list` |
| `report_unanswered` |
| `save_document` |
| `save_to_second_brain` |
| `search_memory` |
| `set_my_preference` |
| `suggest_memory` |
| `task_results` |
| `undo_memory_change` |
| `update_company` |
| `update_contact` |
| `update_deal` |
| `update_task` |
| `upload_knowledge_document` |
| `what_did_i_promise` |
| `what_is_waiting_on_me` |
| `whats_new_in_memory` |

## Docs

- Website: https://scalepilothq.app
- MCP Server: https://scalepilothq.app/mcp

Logo is the ScalePilot logo from the vendor's plugin submission.

## License

MIT
