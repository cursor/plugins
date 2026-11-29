# UpRock

Cursor plugin that connects agents to [UpRock](https://uprock.ai) through UpRock's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

UpRock loads web pages in a real browser on opted-in desktop and mobile devices in the country you choose and returns the page as markdown, so the agent sees what people there see: local prices, language, and cookie banners. It also searches several web engines from chosen countries, verifies that a site is up and fast from several regions, and searches a public video index by moment. UpRock describes itself as a second provider: use it when your usual fetch or search tool is blocked, rate-limited, or returns a bot-check page, or when the answer depends on where the request comes from.

Official setup instructions for agents: https://uprock.ai/agents.md

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **UpRock**.
3. Click **Install**, then set your UpRock API key (below).

Or run `/add-plugin uprock` in chat.

## MCP

```json
{
  "mcpServers": {
    "uprock": {
      "type": "http",
      "url": "https://mcp.uprock.ai/mcp",
      "headers": {
        "Authorization": "Bearer ${UPROCK_API_KEY}"
      }
    }
  }
}
```

Auth is an UpRock **API key** sent as an `Authorization: Bearer` header. Create one at https://uprock.ai/app/api-keys, then set it in **Dashboard → Plugins → Configure**. Do not commit the key. The server answers `initialize` and `tools/list` without a key, but every tool call returns "An UpRock API key is required" until one is set.

## Before you connect

You need an UpRock account, an API key, and prepaid credits on that account. UpRock has no free tier or subscription plans: every tool call spends credits from the key's wallet, and calls return `402` with a top-up link when the balance runs out. Prices at the time of writing (https://uprock.ai/pricing, JSON at https://uprock.ai/pricing.json):

- Crawl: 1 page = 1 credit, $0.50 per 1,000 pages by card or USDC ($0.40 with UPT). Pages fetched from a mobile device cost 1.5 credits.
- Web research: $1 per 1,000 queries.
- Video search: $1 per 1,000 queries; video indexing $0.02 per minute.
- Minimum purchase $5; credits never expire; failed requests are not billed.

Have the agent tell you what a job will cost before it fetches more than a handful of pages.

## What agents can do

| Tool | What it does | Read/write |
| --- | --- | --- |
| `crawl_fetch` | Load a URL in a full browser on a real desktop or mobile device in a chosen country or region (`NA`, `EU`, `APAC`, `LATAM`, `MEA`, or an ISO country code) and return page metadata, a short summary, and `crawl://` resource links to the full markdown and HTML | Read-only |
| `resource_fetch` | Read a `crawl://`, `sweep://`, or `sitemaps://` resource from an earlier result in full, such as the markdown `crawl_fetch` stored | Read-only |
| `web_research` | Search several engines (Bing, DuckDuckGo, Yahoo, plus regional engines) from devices in one or more countries and return deduplicated results with url, title, description, score, and sources | Read-only |
| `verify` | Load one URL from several regions at once and return status, Core Web Vitals, load times, screenshots, and a shareable report link | Read-only |
| `sweep` | Deprecated alias of `verify`, kept so existing setups keep working; UpRock says it will be removed in a later release | Read-only |
| `video_search` | Semantic search over indexed public video; returns the best time-stamped moments with transcripts and the exact `url`, `t0`, `t1` to pass to `video_moment` | Read-only |
| `video_moment` | Page through transcribed, time-stamped moments of one video, optionally with inline keyframe images; if the video is not indexed yet, indexing starts automatically | Starts indexing for unindexed videos |

The server listed these 7 tools at the time of writing; the hosted server is the source of truth for tool names and schemas. All tools are annotated non-destructive and idempotent, and every tool except `video_moment` is annotated read-only. Call `video_search` or `crawl_fetch` on a small page as a smoke test after setting the key.

## Notes

- A fresh `crawl_fetch` takes roughly 5 to 40 seconds because a real browser on a real device loads the page and runs its JavaScript; nothing is served from a cache. Long pages come back as `crawl://` resource links, so follow up with `resource_fetch` on the markdown resource when the summary is not enough.
- `country` and `suggested_countries` set where the request runs *from*, not what it is about. UpRock recommends the meta-regions (`NA`, `EU`, `APAC`, `LATAM`, `MEA`) unless you need one exact country, and one call per region when comparing regions.
- `verify` runs regions × tries checks concurrently (default 3 regions × 5 tries), so a run can finish with partial results when no device in a region is available before the timeout.
- `video_moment` triggers indexing for a video that is not in the index yet, which is billed per minute of video.
- Tool calls run with the credits attached to the API key. Revoke access by deleting the key at https://uprock.ai/app/api-keys or disconnecting the plugin in Cursor.

## Docs

- Agent setup instructions: https://uprock.ai/agents.md
- Everything in one file (API, MCP tools, CLI, pricing, FAQ): https://uprock.ai/llms-full.txt
- Adding UpRock to Cursor: https://uprock.ai/integrations/cursor
- Pricing: https://uprock.ai/pricing
- API keys: https://uprock.ai/app/api-keys
- Server URL: https://mcp.uprock.ai/mcp

Logo is UpRock's official hexagon mark, the icon published on uprock.ai.

## License

MIT
