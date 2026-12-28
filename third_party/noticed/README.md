# noticed

Cursor plugin that connects agents to [noticed](https://noticed.so/) through noticed's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

noticed brings together who you know, your relationship history, and who on your team can make an introduction. Find potential customers, investors, or hires through people you already know; prepare for meetings; and keep track of follow-ups. Connect securely through OAuth, with explicit permission for writes.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **noticed**.
3. Click **Install**, then complete the noticed sign-in prompt.

Or run `/add-plugin noticed` in chat.

## MCP

```json
{
  "mcpServers": {
    "noticed": {
      "type": "http",
      "url": "https://mcp.noticed.so/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through noticed sign-in at `mcp.noticed.so`. noticed supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own noticed account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `get_instructions`, `search_people`, `resolve_person`, `get_person`, `my_profile`, `network_summary`, `add_to_network`, `update_person`, `remove_from_network`, `log_interaction`, `create_action`, `complete_action`, `update_action`, `list_actions`, `delete_action`, `track_intro`, `list_intros`, `suggest_identity_match`, `accept_identity_match`, `dismiss_identity_match`, `mark_different_people`, `list_profile_gaps`, `add_profile_to_person`, `correct_person_claim`, `research_person`, `research_status`, `cancel_research`, `enrich_person`, `enrichment_batch_status`, `move_profile_to_person`, `list_identity_matches`, `create_list`, `list_lists`, `configure_list_review`, `get_list_reviews`, `get_list`, `add_to_list`, `remove_from_list`, `update_list`, `delete_list`, `accept_list_suggestion`, `reject_list_suggestion`, `memory_search`, `memory_save`, `add_note`, `add_memory`, `memory_get`, `get_voice_rules`, `update_team_description`, `account_status`, `get_connected_source_status`, `get_connection_link`, `sync_connected_source`, `create_scheduled_task`, `list_scheduled_tasks`, `update_scheduled_task`, `delete_scheduled_task` |

## Docs

- Website: https://noticed.so/
- Server URL: https://mcp.noticed.so/api/mcp

Logo is the noticed logo from the vendor's plugin submission.

## License

MIT
