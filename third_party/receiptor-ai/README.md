# Receiptor AI

Cursor plugin that connects agents to [Receiptor AI](https://receiptor.ai) through Receiptor AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Get your receipts and invoices ready for your accountant. Connect Receiptor AI to find documents, check amounts and expense categories, summarize totals, and prepare a draft monthly pack with a spreadsheet, available originals, and questions to review.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Receiptor AI**.
3. Click **Install**, then complete the Receiptor AI sign-in prompt.

Or run `/add-plugin receiptor-ai` in chat.

## MCP

```json
{
  "mcpServers": {
    "receiptor-ai": {
      "type": "http",
      "url": "https://mcp.receiptor.ai"
    }
  }
}
```

Auth is OAuth with PKCE through Receiptor AI sign-in at `mcp.receiptor.ai`. Receiptor AI supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Receiptor AI account.

## What agents can do

| Category | Tools |
| --- | --- |
| Workspace | `workspace_get_context`, `workspace_switch` |
| Purchases | `purchases_list`, `purchases_get` |
| Documents | `documents_get_many`, `documents_update_categories`, `documents_search`, `documents_get`, `documents_update`, `documents_respond_to_review`, `documents_list_duplicates`, `documents_scan_duplicates`, `documents_inspect`, `documents_count`, `documents_bulk_edit`, `documents_resolve_duplicates`, `documents_unlink_duplicate`, `documents_unlink_related`, `documents_repair_relationships`, `documents_archive`, `documents_unarchive`, `documents_return_to_books`, `documents_history`, `documents_show` |
| Dimensions | `dimensions_list`, `dimensions_review` |
| Billing | `billing_get`, `billing_list_history` |
| Activity | `activity_search`, `activity_list` |
| Account | `account_questions_list`, `account_questions_answer` |
| Approvals | `approvals_get`, `approvals_approve`, `approvals_reject` |
| Integrations | `integrations_connect`, `integrations_list`, `integrations_send`, `integrations_reconcile`, `integrations_unlink_export` |
| Automations | `automations_list`, `automations_create`, `automations_delete`, `automations_disable` |
| Views | `views_list`, `views_create`, `views_delete` |
| Workspaces | `workspaces_list`, `workspaces_list_members`, `workspaces_update_context`, `workspaces_update_hiring_brief` |
| Context | `context_check_readiness`, `context_requests_list`, `context_requests_group`, `context_requests_resolve`, `context_requests_bulk_resolve` |
| Charts of accounts | `charts_of_accounts_list`, `charts_of_accounts_list_accounts` |
| Recharges | `recharges_list`, `recharges_get`, `recharges_list_accounts`, `recharges_set_account`, `recharges_unset_account`, `recharges_draft`, `recharges_cancel` |
| Exports | `exports_create`, `exports_resolve`, `exports_list`, `exports_get`, `exports_inspect`, `exports_timeline`, `exports_check_books`, `exports_list_blockers`, `exports_retry` |
| Retroactive extractions | `retroactive_extractions_estimate`, `retroactive_extractions_get_estimate` |
| Email sources | `email_sources_list`, `email_sources_enable_monitoring`, `email_sources_delete`, `email_sources_disable_monitoring`, `email_sources_reauthorize` |
| Mobile scanners | `mobile_scanners_list`, `mobile_scanners_activate`, `mobile_scanners_enable_ai`, `mobile_scanners_delete`, `mobile_scanners_deactivate`, `mobile_scanners_disable_ai` |
| Businesses | `businesses_clean_up`, `businesses_review_consolidation`, `businesses_consolidate`, `businesses_list`, `businesses_upsert`, `businesses_update`, `businesses_delete`, `businesses_merge` |
| Suppliers | `suppliers_list`, `suppliers_merge`, `suppliers_rename` |
| Memories | `memories_save`, `memories_suggest_tracking`, `memories_retire_tracking`, `memories_archive`, `memories_list`, `memories_recall` |
| Other | `get_server_info`, `help_center_search`, `currency_convert`, `files_upload`, `pricing_list_plans`, `checks_run`, `referrals_get_or_create`, `notifications_email_report`, `onboarding_get_status` |

## Docs

- Website: https://receiptor.ai
- Server URL: https://mcp.receiptor.ai

Logo is the Receiptor AI logo from the vendor's plugin submission.

## License

MIT
