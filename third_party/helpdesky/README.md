# Helpdesky

Cursor plugin that connects agents to [Helpdesky](https://helpdesky.io) through Helpdesky's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

A helpdesk app for customer support and software documentation for apps and sites. Add a contact form, ticket center, help center, and many AI automation features.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Helpdesky**.
3. Click **Install**, then complete the Helpdesky sign-in prompt.

Or run `/add-plugin helpdesky` in chat.

## MCP

```json
{
  "mcpServers": {
    "helpdesky": {
      "type": "http",
      "url": "https://helpdesky.io/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Helpdesky sign-in at `helpdesky.io`. Helpdesky supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Helpdesky account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `list_tool_sets`, `enable_tool_sets`, `get_profile`, `list_helpdesks`, `get_helpdesk`, `list_articles`, `get_article`, `create_article`, `update_article`, `publish_article`, `unpublish_article`, `delete_article`, `list_categories`, `create_category`, `update_category`, `reorder_categories`, `delete_category`, `list_redirects`, `update_redirect`, `delete_redirect`, `search_help_center`, `ask_help_center`, `search`, `fetch`, `list_conversations`, `get_conversation_counts`, `get_conversation`, `list_conversation_messages`, `reply_to_conversation`, `edit_message`, `delete_message`, `translate_message`, `set_conversation_status`, `assign_conversation`, `mark_conversation_read`, `set_conversation_contact`, `set_conversation_notification_emails`, `mass_close_conversations`, `delete_conversation`, `list_contacts`, `list_contact_conversations`, `block_contact`, `unblock_contact`, `update_contact_email`, `list_operators`, `list_assignable_operators`, `invite_operator`, `invite_operator_batch`, `update_operator_permissions`, `update_operator_role`, `update_operator_notifications`, `remove_operator`, `get_notification_settings`, `update_notification_settings`, `get_messaging_settings`, `update_messaging_settings`, `get_automation_settings`, `update_automation_settings`, `get_overview` |

## Docs

- Website: https://helpdesky.io
- Server URL: https://helpdesky.io/mcp

Logo is the Helpdesky logo from the vendor's plugin submission.

## License

MIT
