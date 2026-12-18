# Artificial Analysis

Cursor plugin that connects agents to [Artificial Analysis](https://artificialanalysis.ai), an independent benchmarking service for AI models and API providers, through Artificial Analysis's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare language models on the Artificial Analysis Intelligence Index and its evaluations, coding and agentic indexes, context window, token prices, output speed, and time to first token; compare how API providers serve a model on speed, latency, and price, with performance over 7, 30, or 90 days and raw measurements; rank text-to-image, image editing, video, speech, and music models from the arenas; and explain any API field or endpoint without using quota. Every tool is read-only.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Artificial Analysis**.
3. Click **Install**, then complete the Artificial Analysis sign-in prompt and approve access.

Or run `/add-plugin artificial-analysis` in chat.

In Grok Bot, open **Settings → Plugins**, install **Artificial Analysis**, and complete the same Artificial Analysis sign-in.

## MCP

```json
{
  "mcpServers": {
    "artificial-analysis": {
      "type": "http",
      "url": "https://mcp.artificialanalysis.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth through Artificial Analysis sign-in, with dynamic client registration. When the plugin connects, sign in, choose an organization, and click **Allow**. There is no API key or client ID to configure, and each user signs in with their own Artificial Analysis account.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need an Artificial Analysis account in an organization. Calls count against that organization's API quota, and the data you see follows its plan: the Free tools work on any plan, and the others need Pro or Commercial, as the table shows.

## What agents can do

| Tool | Purpose | Plan |
| --- | --- | --- |
| `aa_language_models_free` | Language models with headline indexes, token prices, and median speed | Free |
| `aa_language_models` | Language models with every evaluation, blended prices, and percentiles | Pro |
| `aa_language_model` | One language model by slug | Pro |
| `aa_language_model_performance` | A model's performance over 7, 30, or 90 days | Commercial |
| `aa_language_providers` | API providers and the models they serve | Commercial |
| `aa_language_provider` | One API provider by slug | Commercial |
| `aa_language_provider_performance` | A provider's performance over 7, 30, or 90 days | Commercial |
| `aa_language_provider_measurements` | A provider's raw measurements | Commercial |
| `aa_media_rankings_free` | Arena Elo rankings for image, video, speech, and music models | Free |
| `aa_media_rankings` | Arena rankings with rank, samples, pricing, and categories | Pro |
| `artificial_analysis_help` | Usage, and the plan each tool needs | Any |
| `aa_api_context`, `aa_describe_endpoint`, `aa_describe_fields`, `aa_describe_schema` | Explain the API and its fields, without using quota | Any |

Artificial Analysis documents these 15 tools. The hosted server is the source of truth for tool names and schemas; see [Artificial Analysis's plugin README](https://github.com/ArtificialAnalysis/artificial-analysis-plugin) for the current list. Call `artificial_analysis_help` as a read-only smoke test after connecting; it explains usage and the plan each tool needs.

## Notes

- On the Free plan, use `aa_language_models_free` and `aa_media_rankings_free`; the other data tools need Pro or Commercial.
- `aa_api_context`, `aa_describe_endpoint`, `aa_describe_fields`, and `aa_describe_schema` do not use quota. Use them to check what a field means, and whether it can be empty, before quoting it.
- The server sends only the endpoint and query the agent chooses to the Artificial Analysis API, and keeps no conversation content.
- If you are asked to sign in again every hour, the client has no refresh token because it did not request `offline_access`; reconnect.
- The server takes OAuth sign-in only. An `Authorization` header with an API key gets `401 invalid_token`.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Artificial Analysis plugin and tool list: https://github.com/ArtificialAnalysis/artificial-analysis-plugin
- Artificial Analysis: https://artificialanalysis.ai
- Server URL: https://mcp.artificialanalysis.ai/mcp

Logo is the official logo published in Artificial Analysis's `ArtificialAnalysis/artificial-analysis-plugin` repository on GitHub (`assets/logo.svg`).

## License

MIT
