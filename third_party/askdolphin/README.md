# AskDolphin

Cursor plugin that connects agents to [AskDolphin](https://askdolphin.com/) through AskDolphin's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run your store's customer chat from your AI app. Connect AskDolphin to see what happened today, read and answer customer chats, find new leads, check your analytics and see who is on your site. Install and set up your chat widget, find the questions your AI could not answer and add the missing knowledge. Replies and setting changes show a preview first, so you confirm before they go out. You need an AskDolphin account, and you must be the store owner or an admin.

## Install

Open Cursor Settings -> Plugins, search for **AskDolphin**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin askdolphin
```

## MCP

```json
{
  "mcpServers": {
    "askdolphin": {
      "type": "http",
      "url": "https://mcp.askdolphin.com/mcp"
    }
  }
}
```

AskDolphin requires OAuth sign-in with an AskDolphin account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_account` | Get the signed-in user, store, plan, remaining Dolphin AI characters, and widget status. |
| `get_install_status` | Check whether the chat widget is installed and switched on, and when and where it was last seen. |
| `get_install_code` | Get the chat widget install code and the setup steps for a website platform. |
| `check_widget_on_site` | Check that a public page of the store's website has the correct AskDolphin install code. |
| `connect_platform` | Get the link and steps to connect a Shopify, WordPress, or Framer store, or check what is connected. |
| `get_chat_settings` | Get the store's chat widget settings, such as appearance, visibility, AI replies, and colors. |
| `update_chat_settings` | Preview changes to chat widget settings and apply them after confirmation. |
| `get_store_overview` | Get today's store overview, including new and waiting chats, new leads, visitors online, and remaining Dolphin AI characters. |
| `list_conversations` | List inbox conversations that are waiting, assigned to the user, solved, or all. |
| `get_conversation` | Read one conversation with its messages, internal notes, rating, and assignment. |
| `reply_to_conversation` | Preview a reply to a visitor and send it as the signed-in team member after confirmation. |
| `update_conversation` | Assign, close, or reopen a conversation, change its priority, or add an internal note. |
| `list_leads` | List the store's leads, most recently seen first, with their newest chat. |
| `list_online_visitors` | List visitors on the store's site right now, with filters for intent, chat status, page, and country. |
| `track_visitor` | Follow one live visitor's pages, cart, chats, intent, and suggested messages. |
| `send_to_visitor` | Preview a message to a live visitor and send it as the store's AI or as the user after confirmation. |
| `find_unanswered_questions` | Find questions the AI could not fully answer or handed over to the team. |
| `add_knowledge` | Preview adding an FAQ or training the store's AI on web pages, and apply it after confirmation. |
| `test_my_ai` | Ask the store's AI a test question and see its answer without creating a chat, which uses Dolphin AI characters. |
| `search_products` | Search the store's synced products by words, name, or SKU, with price and stock filters. |
| `search_knowledge` | Search what the store's AI knows from its trained sources and help center. |
| `get_analytics` | Get chat analytics for a date range, including conversations, team and AI replies, handovers, and new leads. |

## Docs

- Website: https://askdolphin.com/
- MCP server: https://mcp.askdolphin.com/mcp

Logo is the AskDolphin logo provided by AskDolphin.

## License

MIT
