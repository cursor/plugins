# Twelfth

Cursor plugin that connects agents to [Twelfth](https://twelfth.ai) through Twelfth's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect to a Twelfth workspace and ask about the products, suppliers, sales, inventory, pricing, projects and actions you are allowed to see. The connection reads as your Twelfth account, follows your workspace membership and remits, and uses only the read tools you approve. You can revoke it from Settings → AI & agents at any time.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Twelfth**.
3. Click **Install**, then complete the Twelfth sign-in prompt.

Or run `/add-plugin twelfth` in chat.

## MCP

```json
{
  "mcpServers": {
    "twelfth": {
      "type": "http",
      "url": "https://api.twelfth.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Twelfth sign-in at `api.twelfth.ai`. Twelfth supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Twelfth account.

## What agents can do

| Category | Tools |
| --- | --- |
| Workspace and settings | `twelfth_get_workspace`, `twelfth_list_workspace_members`, `twelfth_get_preferences`, `twelfth_get_settings`, `twelfth_list_category_settings`, `twelfth_list_integration_guides` |
| Actions and routines | `twelfth_list_open_actions`, `twelfth_list_action_changes`, `twelfth_list_routines`, `twelfth_get_routine`, `twelfth_preview_routine`, `nudge` |
| Search and memory | `search`, `fetch`, `search_memory`, `recall_decisions`, `recall_product_lifecycle`, `recall_notes` |
| Projects, documents, and reports | `twelfth_list_projects`, `twelfth_list_project_workflows`, `get_project`, `read_document`, `search_documents`, `list_documents`, `find_artefacts`, `list_reports`, `read_report`, `get_jira_issues`, `get_planning_calendar`, `search_docs` |
| Products and catalogue | `twelfth_list_products`, `twelfth_get_products`, `twelfth_get_category_overview`, `check_product_page`, `get_product_master`, `get_product_ranking`, `find_similar_products`, `search_catalogue`, `get_entity_profile`, `get_entity_context`, `get_methodology` |
| Sales and inventory | `get_sales_metrics`, `get_inventory_position`, `get_top_sellers`, `get_range_summary`, `get_period_sales`, `get_performance_insights`, `get_stockout_risk`, `get_exit_candidates`, `get_aged_stock`, `get_expected_units`, `compare_channels`, `show_chart` |
| Pricing | `twelfth_list_tracked_sets`, `twelfth_get_tracked_set`, `twelfth_list_pricing_retailers`, `twelfth_compare_pricing_skus`, `twelfth_match_pricing_page`, `get_competitor_matched_lines`, `get_price_movements`, `price_intel_lookup`, `price_intel_history`, `price_intel_observations`, `price_intel_summary`, `get_price_scenario`, `get_exchange_rate`, `get_promo_plan` |
| Suppliers and negotiation | `get_supplier_constraints`, `compare_supplier_offer_history`, `get_supplier_buy_prices`, `find_supplier`, `propose_lead_time`, `get_supplier_profile`, `prepare_supplier_briefing`, `get_negotiation_trading`, `get_fact_base`, `get_strategy`, `get_ask`, `rehearse`, `get_negotiate` |
| Tasks and sign-off | `get_task_lines`, `get_task_jira`, `get_order_sizing`, `get_rex_writeback`, `get_sign_off`, `get_apply`, `compare_models` |

## Docs

- Website: https://twelfth.ai
- Server URL: https://api.twelfth.ai/mcp

Logo is the Twelfth logo from the vendor's plugin submission.

## License

MIT
