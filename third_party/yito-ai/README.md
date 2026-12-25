# Yito AI

Cursor plugin that connects agents to [Yito AI](https://yito.ai) through Yito AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Unified OAuth 2.1 Remote MCP server for 55 AI video, image, avatar & audio models (Kling 3.0, Seedance 2.0, Veo 3.1, Wan 2.7, Hailuo 3, Nano Banana 2, FLUX) with 1.2x API pricing, cheap-first multi-provider failover, and automatic $0 failure refunds.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Yito AI**.
3. Click **Install**, then complete the Yito AI sign-in prompt.

Or run `/add-plugin yito-ai` in chat.

## MCP

```json
{
  "mcpServers": {
    "yito-ai": {
      "type": "http",
      "url": "https://yito.ai/api/mcp"
    }
  }
}
```

Yito AI supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Yito AI account. The server also exposes public read-only tools.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_models` | List live, production-ready AI video, image, avatar, and audio model families, such as Kling, Seedance, Veo, Wan, Hailuo, Nano Banana, and Seedream. |
| `get_credit_balance` | Get the signed-in account's available, reserved, and total credit balance, plus the next expiry. |
| `quote_generation` | Calculate the exact credit cost, available balance, credit deficit, and executable status for a video or image generation request before spending credits. |
| `start_generation` | Submit an AI video, image, avatar, or audio generation job, billed against the user's existing Yito subscription or Pay-Once credit wallet. |
| `get_generation_status` | Refresh and return the status, model label, and output artifact URLs for a previously started generation task. |
| `list_recent_generations` | List the user's most recent generation tasks and output artifacts so earlier outputs can be reused. |
| `list_brand_kits` | List the user's active organizations and saved Brand Kits, including brand voice, audience, color palette, typography, and workspace kind. |
| `list_campaigns` | List the user's multi-shot product and ad campaigns, including title, product name, SKU, channels, languages, status, and shot counts. |

## Docs

- Website: https://yito.ai
- Server URL: https://yito.ai/api/mcp

Logo is the Yito AI logo from the vendor's plugin submission.

## License

MIT
