---
name: google-search
description: Search the web with the Google Search MCP in Grok Build when the user needs current information or sources for a claim.
---

# Google Search

Use the plugin’s `serp` MCP at `https://serp.mcp.acedata.cloud/mcp`. It uses the Ace application key saved in **Customize → Plugins → Google Search → Configure**.

Call `serp_google_search` with the user's query. For example, `{"query":"site:docs.python.org tomllib","number":3}` requests three web results. Use `serp_list_search_types` if you need to choose a different result type. Searches use Ace credits.

The search returns results immediately. Cite the relevant titles and links from the response. If the tool returns an error or the results do not support the requested claim, tell the user.

[Google Search service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/google-search/SKILL.md)
