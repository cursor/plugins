# VitalSentinel

Cursor plugin that connects agents to [VitalSentinel](https://www.vitalsentinel.com/mcp) through VitalSentinel's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Remote MCP server for VitalSentinel, SEO and website monitoring for Google and AI search. Ask about your live monitoring data: page changes, robots.txt and sitemap changes, site health issues, real-user and CrUX Core Web Vitals, Lighthouse results, indexing status, server logs (Googlebot and AI crawlers), Google Search Console clicks and queries, web analytics, forms and uptime. OAuth sign-in, workspace-scoped and limited by your role. Works on every plan, Free included.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **VitalSentinel**.
3. Click **Install**, then complete the VitalSentinel sign-in prompt.

Or run `/add-plugin vitalsentinel` in chat.

## MCP

```json
{
  "mcpServers": {
    "vitalsentinel": {
      "type": "http",
      "url": "https://mcp.vitalsentinel.com/mcp"
    }
  }
}
```

VitalSentinel supports OAuth with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_workspaces` | Workspaces you can access, with plan and number of domains. Start here. |
| `list_domains` | Monitored domains. Turns a hostname into the domain_id other tools need. |
| `manage_crux_urls` | Add or remove URLs tracked for CrUX field data. Adding costs 25 credits. Admins and owners only. get_operation_help explains each action. |
| `manage_synthetic_url` | Add, remove or reconfigure Lighthouse test URLs. Adding costs 25 credits. Admins and owners only. get_operation_help explains each action. |
| `run_analytics_report` | Start a web analytics report (25 credits). Do not repeat it to poll: use get_analytics_report. Admins and owners only. |
| `manage_goal` | Create, update or delete a conversion goal. Admins and owners only. get_operation_help explains each action. |
| `manage_analytics_config` | Change the currency, and whether titles, searches and authors are stored. Admins and owners only. |
| `manage_funnel` | Create, update or delete a funnel of 2 to 5 steps. Admins and owners only. get_operation_help explains each action. |
| `run_search_report` | Start a Search Console report (25 credits). Do not repeat it to poll: use get_search_report. Admins and owners only. |
| `move_search_queries` | Put Google search queries into a topic, or take them out. Admins and owners only. |
| `manage_search_dismissal` | Mark a Search Console report row "Not a problem", or undo it. Admins and owners only. get_operation_help explains each action. |
| `manage_brand_pattern` | Add, edit, switch or delete a brand term. Admins and owners only. get_operation_help explains each action. |
| `manage_priority_urls` | Add or remove URLs that Google index checks inspect first. Admins and owners only. get_operation_help explains each action. |
| `manage_robots_annotation` | Add, edit or remove a note on a robots.txt change. Admins and owners only. get_operation_help explains each action. |
| `recompute_sitemap_conflicts` | Check stored sitemap URLs against robots.txt again. Read the result with get_sitemap_conflicts. Admins and owners only. |
| `manage_alert_rule` | Create, update or delete an alert rule on a metric from list_alert_metrics. Admins and owners only. get_operation_help explains each action. |
| `mark_notification_read` | Mark one notification read or unread. get_operation_help explains each action. |
| `delete_notification` | Permanently delete one notification. Cannot be undone. |
| `manage_notification_settings` | Change your notification switches, or which domains are in your summary emails. get_operation_help explains each action. |
| `manage_report_template` | Create, update, duplicate or delete a report template. Admins and owners only. get_operation_help explains each action. |
| `generate_report` | Start a PDF report from a template (25 credits). Returns a job id for get_report_job. |
| `manage_watchlist` | Add, change, resume or remove watched pages and their elements. Admins and owners only. get_operation_help explains each action. |
| `manage_crawl_issue` | Mark an issue as seen, snooze it, accept it as normal or reopen it. Admins and owners only. get_operation_help explains each action. |
| `run_page_check` | Check watched pages now. Costs 25 credits per page, plus up to 5 for status polls. Admins and owners only. |
| `manage_site_health_config` | Change Site Health settings, pinned pages and ignore rules. Admins and owners only. get_operation_help explains each action. |
| `manage_page_monitoring_config` | Change watched elements, ignore rules and other Page Monitoring settings. Admins and owners only. get_operation_help explains each action. |
| `check_site_health_again` | Check an issue's pages again after a fix, or retry a blocked crawl. Admins and owners only. |
| `manage_forms` | Track, change or delete forms, set alerts, or replace the webhook URL (the old one stops). Admins and owners only. get_operation_help explains each action. |
| `read_overview` | Start here for a general question about a site: one summary across all modules for a domain, for its crawl, or for a single URL. get_operation_help explains an operation's units, limits and result fields. |
| `read_domain_setup` | How a domain is set up in VitalSentinel: ownership verification, plan limits, which modules deliver data, tracking snippet settings, timeline annotations, API credits and our own crawler. get_operation_help explains an operation's units, limits and result fields. |
| `read_uptime` | Uptime monitoring: is the site up, availability, incidents and downtime, and the checker configuration. get_operation_help explains an operation's units, limits and result fields. |
| `read_response_times` | Server response times measured by the uptime checks: trend, slow checks, per-phase timing. get_operation_help explains an operation's units, limits and result fields. |
| `read_certificates` | SSL/TLS certificates and domain registration: status, expiry dates and history. get_operation_help explains an operation's units, limits and result fields. |
| `read_crux` | Core Web Vitals from the Chrome UX Report (Google field data, LCP, INP, CLS): current values, trends, distributions, period comparison and tracked pages. get_operation_help explains an operation's units, limits and result fields. |
| `read_synthetic_tests` | Lab performance tests (Lighthouse): scores, results, trends, opportunities and test setup. get_operation_help explains an operation's units, limits and result fields. |
| `read_rum` | Real User Monitoring: Core Web Vitals measured on the site's own visitors, by page, device, country and engagement. get_operation_help explains an operation's units, limits and result fields. |
| `diagnose_rum` | Why real visitors get slow or broken pages: LCP, INP, CLS and TTFB breakdowns, rage clicks and JavaScript errors. get_operation_help explains an operation's units, limits and result fields. |
| `read_web_analytics` | Web analytics: visitors, page views, traffic sources, audience, top pages, authors, custom events and live activity. get_operation_help explains an operation's units, limits and result fields. |
| `read_conversions` | Conversions: goals, funnels, forms, e-commerce revenue and products, and why they moved. get_operation_help explains an operation's units, limits and result fields. |
| `read_search_performance` | Google Search Console performance for web search, Discover, News, images, video and Google AI data (ai_search, ai_discover: no queries or position): clicks, impressions, CTR, position by query, page, topic, country and device. |
| `read_indexing` | Google indexing: which URLs are indexed, why the others are not, what changed, and the URL inspection plan. get_operation_help explains an operation's units, limits and result fields. |
| `read_robots_txt` | robots.txt: the current file, which crawlers it blocks, URL tests, draft simulation and AI bot rules. get_operation_help explains an operation's units, limits and result fields. |
| `read_robots_txt_history` | robots.txt over time: versions, changes and their impact, validation, reliability and notes. get_operation_help explains an operation's units, limits and result fields. |
| `read_sitemaps` | XML sitemaps: status, files, URLs, changes, checks, and URLs that conflict with robots.txt. get_operation_help explains an operation's units, limits and result fields. |
| `read_site_health` | Site Health crawl: the score, technical SEO issues found on pages, their evidence and affected pages, and crawl settings. get_operation_help explains an operation's units, limits and result fields. |
| `read_page_changes` | Page monitoring: what changed on watched pages, stored page versions and change trends. get_operation_help explains an operation's units, limits and result fields. |
| `read_alerts` | Alerts and notifications: rules, fired alerts, deliveries, destinations and preferences. get_operation_help explains an operation's units, limits and result fields. |
| `read_reports` | Generated client reports: templates, sections, job status and report data. get_operation_help explains an operation's units, limits and result fields. |
| `read_server_logs` | Server logs: search engine and AI crawler requests by bot, category, page and status code, plus spoofed bots, bots against human traffic, and log source setup. get_operation_help explains an operation's units, limits and result fields. |
| `read_crawled_pages` | Server logs by page: what bots crawl, how often, site sections, and one page in detail. get_operation_help explains an operation's units, limits and result fields. |
| `read_crawl_budget` | Crawl budget from server logs: wasted crawling, duplicate URLs, errors to fix, URLs bots gave up on, crawl drops, and what outages and certificate changes did to crawling. get_operation_help explains an operation's units, limits and result fields. |
| `read_ai_crawlers` | AI crawlers and assistants (GPTBot, ClaudeBot, PerplexityBot and others) in server logs: activity, what each AI company takes and sends back, and whether they obey robots.txt. get_operation_help explains an operation's units, limits and result fields. |
| `compare_crawl_and_search` | Server logs joined with Google Search Console and web analytics: does crawling turn into clicks and visits. get_operation_help explains an operation's units, limits and result fields. |
| `compare_crawl_and_site_files` | Server logs joined with sitemaps and robots.txt: uncrawled and orphan URLs, and whether bots follow the rules. get_operation_help explains an operation's units, limits and result fields. |
| `get_operation_help` | The full contract of one tool or operation: what it answers, units, time window, limits, what it does not cover, every parameter and every result field. Costs no credits. |

## Docs

- Website: https://www.vitalsentinel.com/mcp
- Server URL: https://mcp.vitalsentinel.com/mcp
- Setup docs: https://docs.vitalsentinel.com/mcp/connecting
- Support: support@vitalsentinel.com

Logo is the VitalSentinel logo from the vendor's plugin submission.

## License

MIT
