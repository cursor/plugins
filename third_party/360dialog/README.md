# 360dialog

Cursor plugin that connects agents to [360dialog](https://360dialog.com), a WhatsApp Business Solution Provider, through 360dialog's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Manage the WhatsApp Business Platform assets on a 360dialog account: list phone numbers (channels) and check their status, quality rating, and messaging limits; create, preview, and delete message templates; update business profiles and webhooks; read messaging and voice analytics; work conversations in the 360dialog inbox; and configure Meta Business Agents.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **360dialog**.
3. Click **Install**, then complete the 360dialog consent and sign-in prompt.

Or run `/add-plugin 360dialog` in chat.

## MCP

```json
{
  "mcpServers": {
    "360dialog": {
      "type": "http",
      "url": "https://mcp.360dialog.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against `mcp.360dialog.com`. Cursor registers itself and prompts for 360dialog sign-in when the plugin connects, so there is no API key or client ID to configure. Before the sign-in screen, 360dialog shows a consent page where you pick the scopes to grant (for example `read:channels`, `write:templates`, `read:inbox`, `send:inbox`, `write:agent`); denying a scope hides the matching tools from the agent. Sign in with email and password, or with Google, Facebook, or Microsoft, and pick an organization if your login has more than one.

Documentation search and skill tools work before you sign in. Every account tool returns an authentication error until you authorize.

## Before you connect

You need a 360dialog account. If you do not have one, the `start_signup` tool returns the sign-up link. What the agent can read and change follows your 360dialog user's role and the scopes you approved. Some tools prompt for a one-time passcode (`request_otp` / `verify_otp`) before a sensitive change goes through.

## What agents can do

The server exposed 138 tools at the time of writing (74 read-only, 64 writes, per the server's own `readOnlyHint` annotations). The families below summarize them; the hosted server is the source of truth for tool names and schemas.

| Family | Tools | Read | Write |
| --- | --- | --- | --- |
| Docs & skills | 5 | Search and read the 360dialog client docs, list and load curated how-to skills, get the sign-up link | — |
| Channels (phone numbers) | 13 | List channels, full channel details, WhatsApp profile, business username suggestions, commerce settings, blocked users | `set_display_name`, `update_channel_profile`, `set_business_username`, `update_commerce_settings`, `enable_local_storage`, `block_users`, `unblock_users` |
| Templates | 5 | `list_templates`, `show_template_preview`, `get_template_json_example` | `create_template`, `delete_template` |
| Webhooks | 3 | `get_webhook` | `set_webhook`, `send_test_webhook_event` |
| Analytics | 2 | `get_messaging_analytics` (sent, delivered, billed), `get_voice_analytics` (calls, duration, cost) | — |
| Account & users | 8 | `get_self`, company and client details, currency migration status, `list_users` | `update_company_details`, `invite_user`, `change_user_role` |
| Onboarding & OTP | 6 | Number eligibility, onboarding link and status, wait for an onboarding step | `request_otp`, `verify_otp` |
| Platform status | 4 | 360dialog/WhatsApp status, your status-email subscriptions | `subscribe_platform_status_updates`, `unsubscribe_platform_status_updates` |
| Partner change | 3 | List and preview requests to move numbers to another partner | `create_partner_change_request` |
| Sandbox | 6 | Complete registration, read sandbox webhook config and received events | `sandbox_register_number`, `sandbox_send_message`, `sandbox_configure_webhook` |
| Inbox | 13 | List, search, and read conversations; list inboxes, agents, groups, tags, and saved responses | `inbox_send_message`, `inbox_apply_saved_response`, `inbox_assign_conversation`, `inbox_tag_conversation`, `inbox_mark_conversation_as_read` |
| Meta Business Agent (`mba_*`) | 70 | Eligibility and state, settings, business info, FAQs, websites, files, agent and UI skills, allowlist, product catalogs, budgets, connectors and connector tools and logs, eval cases and results, event, conversation, tool-call, and usage insights | Onboard and delete the agent; replace settings, business info, and budgets; create, update, and delete FAQs, websites, files, skills, UI skills, allowlist entries, connectors, connector credentials, and connector tools; `mba_run_connector_tool`, `mba_send_agent_event`, `mba_test_agent`, `mba_release_thread_control`, `mba_send_message`, `mba_start_eval_run` |

360dialog's docs also describe balance, invoice, API key, security-setting, and number lifecycle (cancel, reactivate, currency change) capabilities; those tools were not in the unauthenticated tool list and may appear only after sign-in with the matching scopes.

Call `get_self`, then `list_channels` and `get_webhook`, as a read-only smoke test after connecting. The server also ships UI resources (channel list, profile, template preview, analytics chart, OTP entry, confirmation dialog) for clients that render MCP UI.

## Notes

- `create_template` submits a template to Meta for review and `delete_template` removes one; neither is reversible from the agent. Review the template body and category before approving.
- `update_channel_profile`, `set_display_name`, and `set_business_username` change what WhatsApp users see for your number; display-name changes go through Meta review.
- `set_webhook` replaces the channel's webhook URL and headers, which affects live message delivery to your systems. Confirm the URL before approving. `send_test_webhook_event` posts sample events to that endpoint.
- `inbox_send_message`, `inbox_apply_saved_response`, `sandbox_send_message`, and `mba_send_message` send real WhatsApp messages. Messages outside the 24-hour customer service window need an approved template.
- `mba_*` writes reconfigure a live Meta Business Agent that answers your customers; `mba_update_*` and `mba_replace_*` calls replace the whole object rather than patching it, so send complete settings.
- `block_users`, `enable_local_storage`, `change_user_role`, and `create_partner_change_request` have account-wide effects; check the target channel or user first.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- 360dialog MCP: https://docs.360dialog.com/docs/get-started/mcp
- 360dialog Hub (channels, templates, webhooks): https://docs.360dialog.com/docs/hub/overview
- Inbox: https://docs.360dialog.com/docs/inbox/overview
- Meta Business Agent: https://docs.360dialog.com/docs/mba/meta-business-agent
- Server URL: https://mcp.360dialog.com/mcp

Logo is 360dialog's official "360D" mark, the 256×256 icon the MCP server publishes.

## License

MIT
