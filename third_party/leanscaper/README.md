# LeanScaper

Cursor plugin that connects agents to [LeanScaper](https://leanscaper.com) through LeanScaper's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

LeanScaper runs landscaping and trades companies: boards and cards, documents, huddles, customers and jobs, rhythms, and the scorecard. Ask about your company's work, find what was said in a huddle, and create or update cards and documents. Each person signs in with their own LeanScaper account and sees only what their role allows.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **LeanScaper**.
3. Click **Install**, then complete the LeanScaper sign-in prompt.

Or run `/add-plugin leanscaper` in chat.

## MCP

```json
{
  "mcpServers": {
    "leanscaper": {
      "type": "http",
      "url": "https://api.leanscaper.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through LeanScaper sign-in at `ai.leanscaper.com`, with the `profile`, `email`, and `offline_access` scopes. LeanScaper supports dynamic client registration, so there is no client ID or API key to configure. A paid LeanScaper plan is needed.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `get_current_user` |
| Search | `search`, `search_everything`, `fetch`, `search_help_docs` |
| LeanBoards and cards | `list_boards`, `get_board`, `create_board`, `list_board_cards`, `list_cards`, `get_card`, `create_card`, `update_card`, `move_cards`, `complete_cards`, `add_card_comment`, `attach_file_to_card` |
| LeanDocs and files | `list_documents`, `get_document`, `create_document`, `update_document`, `list_document_access`, `share_document`, `unshare_document`, `save_file`, `get_file` |
| Customers and jobs | `list_customers`, `get_customer`, `create_customer`, `create_customer_job_site`, `list_customer_jobs`, `get_customer_job`, `create_customer_job`, `tag_to_customer`, `untag_from_customer` |
| Huddles | `list_huddles`, `get_huddle`, `list_huddle_agendas`, `get_huddle_agenda` |
| Rhythms | `list_rhythms`, `get_rhythm`, `list_rhythm_runs` |
| Scorecard | `get_scorecard`, `enter_scorecard_values` |
| Messages | `list_message_threads`, `get_message_thread`, `list_message_thread_messages`, `send_message`, `create_message_channel`, `add_message_channel_members` |
| Lana and agents | `list_lana_conversations`, `list_lana_conversation_messages`, `list_agents`, `get_agent` |
| People and roles | `list_employees`, `list_roles`, `get_position_assignment_history` |
| Notifications | `list_notifications` |
| AI usage | `get_ai_usage`, `list_credit_caps` |
| Org admin | `list_invitations`, `invite_people`, `revoke_invitation`, `list_join_requests`, `approve_join_request`, `decline_join_request`, `deactivate_employee`, `reactivate_employee`, `list_org_rhythms`, `get_org_rhythm`, `pause_org_rhythm`, `resume_org_rhythm` |

## Docs

- Website: https://leanscaper.com
- Server URL: https://api.leanscaper.com/mcp

Logo is LeanScaper's mark from the vendor's plugin submission.

## License

MIT
