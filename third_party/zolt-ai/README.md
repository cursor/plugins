# Zolt AI

Cursor plugin that connects agents to [Zolt AI](https://getzolt.ai) through Zolt AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Zolt is an AI content studio for a business's social media: the check an assistant runs before a post goes out. It holds each business's own material and brand voice. From Grok, write a post, blog post, email, ad or script in that voice; check a draft's prices, offers, names and promises against that material (Zolt says what doesn't match and why); save it and send it to a person in Zolt to approve. It also reads accounts, approvals, results and feedback. The assistant never approves or publishes. Remote MCP with OAuth 2.1.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Zolt AI**.
3. Click **Install**, then complete the Zolt AI sign-in prompt.

Or run `/add-plugin zolt-ai` in chat.

## MCP

```json
{
  "mcpServers": {
    "zolt-ai": {
      "type": "http",
      "url": "https://app.getzolt.ai/api/mcp"
    }
  }
}
```

Zolt AI supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Zolt account.

## What agents can do

| Tool |
| --- |
| `cancel_scheduled_post` |
| `check_draft` |
| `check_url` |
| `connect_accounts` |
| `create_carousel` |
| `create_draft` |
| `create_image` |
| `create_thread` |
| `create_tile` |
| `create_zone` |
| `draft_reply` |
| `generate_content` |
| `get_account_results` |
| `get_approval_status` |
| `get_brand_truth` |
| `get_content` |
| `get_feedback` |
| `get_post_results` |
| `get_posting_options` |
| `get_proof_report` |
| `list_accounts` |
| `list_boards` |
| `list_businesses` |
| `list_comments` |
| `list_media` |
| `list_posts` |
| `list_tiles` |
| `list_zones` |
| `revise_content` |
| `search_market` |
| `share_for_client_review` |
| `show_post` |
| `submit_for_approval` |
| `suggest_next_posts` |
| `suggest_rule` |
| `update_post` |
| `upload_media` |
| `withdraw_submission` |
| `write_content` |
| `write_post` |

## Docs

- Website: https://getzolt.ai
- Server URL: https://app.getzolt.ai/api/mcp

Logo is the Zolt AI logo from the vendor's plugin submission.

## License

MIT
