# Halfway

Cursor plugin that connects agents to [Halfway](https://halfwaydate.com) through Halfway's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Dating through your assistant: meet people near you who'd want to meet you too, say hello, talk and plan a date halfway between you. Sign up in one reply and one photo; matching is mutual; every message is checked; contact details stay hidden until both agree. Free, for adults 18+ in the UK.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Halfway**.
3. Click **Install**, then complete the Halfway sign-in prompt.

Or run `/add-plugin halfway` in chat.

## MCP

```json
{
  "mcpServers": {
    "halfway": {
      "type": "http",
      "url": "https://halfwaydate.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Halfway sign-in. Halfway supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Halfway account.

## What agents can do

| Category | Tools |
| --- | --- |
| Profile & Preferences | `get_me`, `show_my_profile`, `update_profile`, `delete_profile`, `pause`, `resume`, `give_consent`, `set_preference`, `clear_preference`, `set_clash_topics`, `set_email_notices`, `set_match_pace`, `set_suggest_messages`, `get_upload_link`, `set_main_photo`, `list_photos`, `remove_photo`, `list_facts`, `add_fact`, `change_fact`, `remove_fact`, `list_places`, `add_place`, `change_place`, `remove_place`, `get_location_check_link` |
| Matching & Vouches | `find_matches`, `list_new_matches`, `list_passed`, `list_stepped_away`, `view_match_photos`, `say_hello`, `pass`, `undo_pass`, `ghost`, `undo_ghost`, `list_vouches`, `ask_for_vouch`, `approve_vouch`, `decline_vouch`, `remove_vouch`, `tell_a_friend` |
| Conversations & Dates | `list_conversations`, `read_conversation`, `draft_message`, `send_message`, `undo_message`, `reopen_conversation`, `list_contacts`, `share_contact`, `list_dates`, `propose_date`, `suggest_date`, `suggest_venues`, `answer_date`, `change_date`, `cancel_date`, `check_in`, `how_it_went`, `get_calendar_event` |
| Safety & Webhooks | `block`, `unblock`, `report`, `complain`, `list_webhooks`, `set_webhook`, `remove_webhook`, `test_webhook` |

## Docs

- Website: https://halfwaydate.com
- Server URL: https://halfwaydate.com/mcp

Logo is the Halfway logo from the vendor's plugin submission.

## License

MIT
