# Vantage AI Visibility

Cursor plugin that connects agents to [Vantage AI Visibility](https://vantagemcp.dev) through Vantage AI Visibility's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

AI visibility checker and AI citation tracker for SEO, GEO and AEO. See whether ChatGPT, Gemini, Perplexity and Google AI Overviews cite your website or mention your brand, which questions already cite you, who is cited instead, and what the cited answer covers that your page does not. Ask "Does ChatGPT cite my site?", "Who is cited instead of us?" or "Why is my page not cited?". Eleven read-only tools; it never changes your site. Sign in with your email. Works on every plan, Free included (30 units a month, no card).

## Install

Open Cursor Settings -> Plugins, search for **Vantage AI Visibility**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin vantage-ai-visibility
```

## MCP

```json
{
  "mcpServers": {
    "vantage-ai-visibility": {
      "type": "http",
      "url": "https://vantagemcp.dev/mcp"
    }
  }
}
```

Vantage AI Visibility requires OAuth sign-in with a Vantage AI Visibility account.

## What agents can do

### Citations

| Tool | Description |
| --- | --- |
| `find_citation_leaders` | Find which domains are cited most in AI answers for a topic, and where chosen domains rank among them. |
| `find_cited_questions` | Find the questions people ask AI answer engines where a domain is already cited. |
| `analyze_citation_coverage` | Check which of several prompts or keywords cite a specific domain. |
| `analyze_citation_trend` | Track how a domain's AI citation count has moved month over month. |
| `get_check_history` | Read back your earlier citation coverage results for a domain, newest first. |

### Content

| Tool | Description |
| --- | --- |
| `analyze_citation_structure` | Analyze the structure of the AI answer cited for a keyword, including its opening, lists, and sources. |
| `analyze_citation_structure_batch` | Analyze the structure of the AI answers for several related keywords in one call. |
| `analyze_citation_gap` | Compare your page's structure with the AI answer cited for a keyword and get a list of changes worth testing. |
| `check_page_readiness` | Check whether a page has what AI answers look for before citing it, and what to change. |

### Usage and options

| Tool | Description |
| --- | --- |
| `get_supported_options` | List the AI engines, platforms, and markets each tool accepts, and the per-call limits. |
| `get_usage` | Check how much of this billing period's quota is left. |

## Docs

- Website: https://vantagemcp.dev
- MCP server: https://vantagemcp.dev/mcp

Logo is the Vantage AI Visibility logo from the vendor's plugin submission.

## License

MIT
