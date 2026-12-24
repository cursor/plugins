# Streams

Cursor plugin that connects agents to [Streams](https://streamsai.com) through Streams's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Streams is a workspace where teams and agents plan, build, and ship together in shared conversations. Connect to Streams to find and manage streams, read and send messages and replies, work with files, and draft or manage agentic cycles. Sign in with your Streams account; tools run as you in your organization.

## Install

Open Cursor Settings -> Plugins, search for Streams, click Install, and complete the sign-in prompt. You can also run `/add-plugin streams`.

## MCP

```json
{
  "mcpServers": {
    "streams": {
      "type": "http",
      "url": "https://api.streams.chat/mcp",
      "placement": "server"
    }
  }
}
```

Streams supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Streams account.

## What agents can do

| Tool |
| --- |
| `activity_count` |
| `add_stream_members` |
| `advance_cycle_run` |
| `ask_user_questions` |
| `assign_run_operator` |
| `attach_stream_resource` |
| `cancel_cycle_run` |
| `change_cycle_condition_path` |
| `complete_upload` |
| `create_cycle` |
| `create_stream` |
| `create_text_file` |
| `create_upload` |
| `decide_library_suggestion` |
| `delete_cycle` |
| `delete_message` |
| `delete_stream` |
| `detach_stream_resource` |
| `draft_cycle` |
| `edit_message` |
| `finish_cycle_run_here` |
| `get_agent` |
| `get_asset` |
| `get_asset_url` |
| `get_catalog_version` |
| `get_cycle_run` |
| `get_me` |
| `get_message` |
| `get_population_history` |
| `get_provider_policy` |
| `get_stream` |
| `get_stream_about` |
| `get_stream_analytics` |
| `get_ui_interaction` |
| `learn_about_streams` |
| `leave_stream` |
| `library_list` |
| `library_read` |
| `library_search` |
| `library_suggest_add_file` |
| `library_suggest_add_link` |
| `library_suggest_create_folder` |
| `library_suggest_delete` |
| `library_suggest_move` |
| `library_suggest_update` |
| `list_activity` |
| `list_agents` |
| `list_cycle_runs` |
| `list_cycle_templates` |
| `list_cycles` |
| `list_direct_messages` |
| `list_joinable_streams` |
| `list_messages` |
| `list_people` |
| `list_product_docs` |
| `list_sessions` |
| `list_stream_gallery` |
| `list_stream_resources` |
| `list_streams` |
| `list_thread_sessions` |
| `manage_ui_interaction` |
| `mark_activity_done` |
| `mark_read` |
| `open_direct_message` |
| `override_cycle_condition` |
| `press_task_list_action` |
| `preview_provider_policy` |
| `read_asset_content` |
| `read_product_doc` |
| `remove_stream_member` |
| `request_agent_invite` |
| `resolve_cycle_condition` |
| `restore_stream` |
| `resume_cycle_run` |
| `retry_agent_invocation` |
| `retry_cycle_condition` |
| `retry_phase_check` |
| `rollback_cycle_run` |
| `search` |
| `search_product_docs` |
| `send_message` |
| `set_provider_policy` |
| `set_session_completion` |
| `set_stream_about` |
| `show_activity_cards` |
| `show_agent_cards` |
| `show_calendar` |
| `show_chart` |
| `show_connect_agent` |
| `show_connect_tools` |
| `show_cycle_cards` |
| `show_html_preview` |
| `show_media_carousel` |
| `show_message_draft` |
| `show_stream_cards` |
| `show_task_list` |
| `show_whiteboard` |
| `start_cycle_run` |
| `stop_agent_invocation` |
| `submit_ui_interaction` |
| `submit_ui_interaction_with_notes` |
| `update_cycle` |
| `update_stream` |
| `update_stream_member_role` |
| `wait_for_reply` |

## Docs

- Website: https://streamsai.com
- MCP Server URL: `https://api.streams.chat/mcp`

Logo is the Streams logo from the vendor's plugin submission.

## License

MIT
