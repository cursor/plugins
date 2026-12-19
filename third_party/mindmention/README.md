# MindMention

Cursor plugin that connects agents to [MindMention](https://mindmention.com) through MindMention's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

MindMention helps brands and marketing agencies monitor AI search visibility, analyze competitor mentions and citations, audit websites, and discover opportunities to improve their AEO and GEO strategies. Its MCP server gives authenticated users access to their brand data and research workflows.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **MindMention** and click Install.
3. Complete the MindMention sign-in prompt.

Or run `/add-plugin mindmention`.

## MCP

```json
{
  "mcpServers": {
    "mindmention": {
      "type": "http",
      "url": "https://app.mindmention.com/api/mcp"
    }
  }
}
```

MindMention uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own MindMention account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Brands | List, read, create and update brands, draft a brand from its website, and read brand indexing, partnerships, search and traffic data | `list_brands`, `get_brand`, `get_brands_summary`, `create_brand`, `update_brand`, `draft_brand_from_site`, `get_brand_indexing`, `get_brand_partnerships`, `get_brand_search`, `get_brand_traffic` |
| Competitors | Find, draft, add and remove competitors, and read competitor searches and their summaries | `list_competitors`, `find_competitors`, `draft_competitors`, `add_competitors`, `remove_competitor`, `list_competitor_searches`, `get_competitor_search`, `get_competitor_searches_summary` |
| Personas and questions | List, draft and create personas, and suggest and save buying questions | `list_personas`, `draft_personas`, `create_personas`, `suggest_questions`, `save_questions` |
| AI visibility research | Create, estimate and run researches, set their status, read runs, answers and insights, and read visibility overviews, guides, credits and segment benchmarks | `list_researches`, `get_research`, `create_research`, `estimate_research`, `set_research_status`, `start_research_run`, `list_runs`, `get_run`, `get_run_insights`, `list_run_answers`, `get_visibility_overview`, `get_visibility_guide`, `get_visibility_credits`, `get_segment_benchmark` |
| Site checks and audits | Check a site, read recent site checks and their summary, start and read site audits, and suggest page titles | `check_site`, `list_recent_site_checks`, `get_site_checks_summary`, `start_site_audit`, `get_site_audit`, `suggest_page_titles` |
| Site portfolio | List and add portfolio sites, read the portfolio summary and site history, and estimate and start portfolio analyses | `list_portfolio_sites`, `add_portfolio_sites`, `get_site_portfolio_summary`, `get_portfolio_site_history`, `estimate_portfolio_analysis`, `start_portfolio_analysis` |
| Search opportunities and keywords | Find search opportunities and plan keywords | `get_search_opportunities`, `plan_keywords` |
| Account and help | Read the current organization and user profile, and search the MindMention manual | `get_current_organization`, `get_user_profile`, `search_manual`, `get_manual_topic` |

## Docs

- Website: https://mindmention.com
- Server URL: https://app.mindmention.com/api/mcp

Logo is the MindMention logo from the vendor's plugin submission.

## License

MIT
