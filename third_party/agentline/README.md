# AgentLine

Cursor plugin that connects agents to [AgentLine](https://agentline.cloud) through AgentLine's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

AgentLine gives your AI agent a real phone number. From Grok Bot or Cursor, the agent can create voice agents with custom prompts and voices, buy and release numbers, place outbound calls, answer inbound calls automatically, read transcripts and inbound SMS, and receive call events by webhook or polling. Docs: https://docs.agentline.cloud

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **AgentLine**.
3. Click **Install**, then complete the AgentLine sign-in prompt.

Or run `/add-plugin agentline` in chat.

## MCP

```json
{
  "mcpServers": {
    "agentline": {
      "type": "http",
      "url": "https://api.agentline.cloud/mcp"
    }
  }
}
```

AgentLine supports OAuth 2.1 with PKCE and dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own AgentLine account.

## What agents can do

| Category | Tools |
| --- | --- |
| Agents | `create_agent`: create a voice agent; `get_agent`: get a voice agent; `list_agents`: list voice agents; `update_agent`: update a voice agent; `delete_agent`: delete a voice agent |
| Calls | `make_outbound_call`: place an outbound call; `await_incoming_call`: wait for an incoming call; `await_call_event`: wait for an event on a call; `get_call_state`: get the state of a call; `update_call_state`: update the state of a call; `push_call_context`: send context to a live call; `hangup_call`: hang up a call; `list_calls`: list calls; `get_call_details`: get call details; `get_call_transcript`: get a call transcript |
| Messages | `send_sms`: send an SMS; `list_messages`: list SMS messages |
| Phone numbers | `list_phone_numbers`: list phone numbers; `buy_phone_number`: buy a phone number; `release_phone_number`: release a phone number |
| Contacts | `create_contact`: create a contact; `get_contact`: get a contact; `list_contacts`: list contacts; `update_contact`: update a contact; `delete_contact`: delete a contact; `list_contact_facts`: list facts about a contact; `set_contact_fact`: set a fact about a contact; `delete_contact_facts`: delete facts about a contact |
| Knowledge | `remember_fact`: save a knowledge fact; `list_knowledge_facts`: list knowledge facts; `search_knowledge_facts`: search knowledge facts; `delete_knowledge_fact`: delete a knowledge fact |
| Voices | `list_available_voices`: list available voices; `get_account_voice`: get the account voice; `set_account_voice`: set the account voice; `reset_account_voice`: reset the account voice |
| Events and webhooks | `peek_events`: peek at pending events; `poll_events`: poll for events; `set_webhook`: set the webhook; `get_webhook`: get the webhook; `test_webhook`: send a test webhook; `delete_webhook`: delete the webhook |
| Account | `get_account_balance`: get the account balance; `get_expenditure_breakdown`: get a spending breakdown |
| Feedback | `list_feedback`: list feedback; `submit_feedback`: submit feedback to AgentLine |

## Docs

- Website: https://agentline.cloud
- Docs: https://docs.agentline.cloud
- Server URL: https://api.agentline.cloud/mcp

Logo is the AgentLine logo from the vendor's plugin submission.

## License

MIT
