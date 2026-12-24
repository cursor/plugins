# Oltia: Launch, Capture, Convert

Cursor plugin that connects agents to [Oltia: Launch, Capture, Convert](https://getoltia.com) through Oltia: Launch, Capture, Convert's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Oltia is a web platform built for AI agents. Your agent builds the site and Oltia runs it in production. Through this MCP server, agents can manage Oltia websites: create sites, write, schedule and publish blog posts, connect custom domains, read form leads and sales, and set up analytics, SEO, A/B tests and email campaigns.

## Install

Open Cursor Settings -> Plugins, search for **Oltia: Launch, Capture, Convert**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin oltia`.

## MCP

```json
{
  "mcpServers": {
    "oltia": {
      "type": "http",
      "url": "https://app.getoltia.com/api/mcp"
    }
  }
}
```

Oltia supports dynamic client registration with OAuth, so there is no client ID or API key to configure. Each person signs in with their own Oltia account.

## What agents can do

### Organization & Projects

| Tool | Description |
| --- | --- |
| `get_current_organization` | Get current organization details |
| `get_organization_details` | Get detailed organization info |
| `update_organization` | Update organization settings |
| `get_billing_summary` | Get billing summary |
| `list_projects` | List projects |
| `get_projects_summary` | Get summary of projects |
| `create_project` | Create a new project |
| `update_project` | Update project settings |
| `delete_project` | Delete a project |
| `get_project_context` | Get project context |
| `get_project_notes` | Get project notes |
| `update_project_notes` | Update project notes |
| `submit_feedback` | Submit product feedback |

### Deployments, Pages & Domains

| Tool | Description |
| --- | --- |
| `list_deployments` | List deployments |
| `prepare_deploy` | Prepare a site deployment |
| `complete_deploy` | Complete a site deployment |
| `publish_deployment` | Publish a deployment |
| `rollback_deployment` | Roll back a deployment |
| `get_pages` | Get site pages |
| `update_pages` | Update site pages |
| `get_page_visibility` | Get page visibility settings |
| `get_redirects` | Get site redirects |
| `update_redirects` | Update site redirects |
| `get_not_found` | Get 404 page configuration |
| `screenshot_site` | Capture a screenshot of a site |
| `list_domains` | List custom domains |
| `add_domain` | Add a custom domain |
| `check_domain` | Check domain configuration |
| `verify_domain` | Verify domain ownership |
| `set_primary_domain` | Set primary domain |
| `remove_domain` | Remove a custom domain |
| `list_site_images` | List site images |
| `prepare_image_upload` | Prepare an image upload |
| `delete_site_image` | Delete a site image |

### CMS, Collections & Changelog

| Tool | Description |
| --- | --- |
| `list_collections` | List content collections |
| `create_collection` | Create a content collection |
| `update_collection` | Update a content collection |
| `list_entries` | List collection entries |
| `get_entries_summary` | Get summary of entries |
| `get_entry` | Get a collection entry |
| `create_entry` | Create a collection entry |
| `update_entry` | Update a collection entry |
| `delete_entry` | Delete a collection entry |
| `preview_post` | Preview a blog post |
| `publish_entry` | Publish an entry |
| `unpublish_entry` | Unpublish an entry |
| `schedule_entry` | Schedule an entry |
| `list_changelog` | List changelog entries |
| `add_changelog_entry` | Add a changelog entry |

### Forms, Leads, Purchases & Email

| Tool | Description |
| --- | --- |
| `get_forms` | Get forms configuration |
| `update_forms` | Update forms configuration |
| `list_form_submissions` | List form submissions |
| `export_form_submissions` | Export form submissions |
| `delete_form_submissions` | Delete form submissions |
| `get_purchases` | Get purchase details |
| `list_purchases` | List purchases |
| `get_email` | Get email configuration |
| `update_email` | Update email configuration |
| `test_email` | Send a test email |

### Analytics, SEO, Campaigns & Experiments

| Tool | Description |
| --- | --- |
| `get_analytics` | Get analytics configuration |
| `update_analytics` | Update analytics configuration |
| `get_site_traffic` | Get site traffic metrics |
| `get_site_audience` | Get site audience metrics |
| `get_site_activity` | Get site activity metrics |
| `get_crawler_activity` | Get crawler activity |
| `get_seo` | Get SEO settings |
| `update_seo` | Update SEO settings |
| `get_search_console` | Get Google Search Console status |
| `get_search_performance` | Get search performance data |
| `inspect_url` | Inspect a URL for indexing |
| `get_bing` | Get Bing Webmaster Tools status |
| `get_conversions` | Get conversions configuration |
| `update_conversions` | Update conversions configuration |
| `test_conversions` | Test conversion tracking |
| `get_conversion_pages` | Get conversion pages |
| `get_site_campaigns` | Get site campaigns |
| `update_site_campaigns` | Update site campaigns |
| `get_campaign` | Get a campaign |
| `get_campaign_catalog` | Get campaign catalog |
| `switch_campaign` | Switch active campaign |
| `get_funnel` | Get funnel details |
| `get_funnel_catalog` | Get funnel catalog |
| `get_personalization` | Get personalization rules |
| `update_personalization` | Update personalization rules |
| `get_experiments` | Get A/B experiments |
| `update_experiments` | Update A/B experiments |
| `get_experiment_results` | Get A/B experiment results |

### Integrations, Webhooks & Manual

| Tool | Description |
| --- | --- |
| `get_integrations` | Get connected integrations |
| `get_github` | Get GitHub integration status |
| `link_github_repo` | Link a GitHub repository |
| `disconnect_github` | Disconnect GitHub integration |
| `connect_posthog` | Connect PostHog |
| `disconnect_posthog` | Disconnect PostHog |
| `connect_search_console` | Connect Google Search Console |
| `disconnect_search_console` | Disconnect Google Search Console |
| `disconnect_google` | Disconnect Google integration |
| `disconnect_bing` | Disconnect Bing integration |
| `get_key_link` | Get API key link |
| `get_webhooks_summary` | Get webhooks summary |
| `list_webhook_endpoints` | List webhook endpoints |
| `create_webhook_endpoint` | Create a webhook endpoint |
| `update_webhook_endpoint` | Update a webhook endpoint |
| `delete_webhook_endpoint` | Delete a webhook endpoint |
| `set_webhook_endpoint_active` | Enable or disable a webhook endpoint |
| `get_webhook_secret_link` | Get webhook secret link |
| `list_webhook_deliveries` | List webhook deliveries |
| `redeliver_webhook_delivery` | Redeliver a webhook event |
| `send_webhook_test_event` | Send a test webhook event |
| `list_manual_topics` | List Oltia manual topics |
| `get_manual_topic` | Get a manual topic |
| `search_manual` | Search the Oltia manual |

## Docs

- Website: https://getoltia.com
- MCP server: `https://app.getoltia.com/api/mcp`

Logo is the Oltia: Launch, Capture, Convert logo from the vendor's plugin submission.

## License

MIT
