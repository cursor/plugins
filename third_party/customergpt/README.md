# CustomerGPT

Cursor plugin that connects agents to [CustomerGPT](https://customergpt.ai) through CustomerGPT's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build AI customer-support chatbots from your website content, test their answers, get the embed code, and review conversations, leads and analytics. Requires a CustomerGPT plan with API access (Growth or higher).

## Install

In Cursor, open **Settings -> Plugins**, search for **CustomerGPT**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin customergpt`.

## MCP

```json
{
  "mcpServers": {
    "customergpt": {
      "type": "http",
      "url": "https://api.customergpt.ai/api/mcp"
    }
  }
}
```

CustomerGPT uses OAuth 2.0 with dynamic client registration and PKCE (S256), so there is no client ID or API key to configure. Each person signs in with their own CustomerGPT account and chooses read-only or read-and-write access.

## What agents can do

| Area | Tools |
| --- | --- |
| Chatbots and embed | `chatbots_list`, `chatbots_get`, `installation_snippet`, `chatbots_create`, `chatbots_update`, `chatbots_delete` |
| Knowledge and training | `sources_list`, `training_status`, `jobs_get`, `sources_add`, `sources_sync`, `sources_delete` |
| Custom responses | `responses_list`, `responses_create`, `responses_update`, `responses_delete` |
| Conversations and messaging | `conversations_list`, `conversations_get`, `messages_send`, `conversations_update`, `conversations_tag`, `conversations_bulk_update`, `messages_reply` |
| Analytics, account, and team | `analytics_get`, `account_usage`, `account_limits`, `tokens_list`, `members_list`, `tokens_revoke`, `members_remove` |

## Docs

- Website: https://customergpt.ai
- MCP docs: https://customergpt.ai/docs/developers/mcp
- MCP server URL: https://api.customergpt.ai/api/mcp

Logo is the CustomerGPT logo from the vendor's plugin submission.

## License

MIT
