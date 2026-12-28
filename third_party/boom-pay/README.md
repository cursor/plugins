# Boom Pay

Cursor plugin that connects agents to [Boom Pay](https://www.boompay.app/) through Boom Pay's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect Boom, the leasing operating system, to work with your leasing data in plain language. Search leads and properties, track showings and applications, and analyze conversion, listing performance and calls across one property or a whole portfolio.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Boom Pay** and click Install.
3. Complete the Boom Pay sign-in prompt.

Or run `/add-plugin boom-pay`.

## MCP

```json
{
  "mcpServers": {
    "boom-pay": {
      "type": "http",
      "url": "https://mcp.boompay.app/mcp"
    }
  }
}
```

Boom Pay uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Boom portal account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Leads | Search leads, read lead sources, stages and notes, and create or update leads and notes | `search_leads`, `list_lead_sources`, `list_lead_stages`, `list_notes`, `create_lead`, `update_lead`, `add_note` |
| Properties and listings | Search properties, units and listing candidates and read listing views and portfolio snapshots | `search_properties`, `search_listing_candidates`, `get_unit_details`, `get_listing_view_counts`, `get_portfolio_listings_snapshot` |
| Reports | Read conversion, lead source, application pipeline, daily application, funnel velocity and no-show reports | `get_conversion_report`, `get_leads_by_source`, `get_application_pipeline_report`, `get_daily_applications_report`, `get_funnel_velocity_report`, `get_no_show_report` |
| Help and feedback | Read a getting-started guide to Boom's features and send product feedback | `list_capabilities`, `submit_feedback` |

## Docs

- Website: https://www.boompay.app/
- Server URL: https://mcp.boompay.app/mcp

Logo is the Boom Pay logo from the vendor's plugin submission.

## License

MIT
