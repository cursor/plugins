# Lev

Cursor plugin that connects agents to [Lev](https://www.lev.com), the commercial real estate (CRE) financing platform, through Lev's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search and manage deals, browse Deal Room documents and diligence checklists, ask questions answered from a deal's indexed source documents, run and read Lev's lender match, open and advance lender placements, record and compare term sheets, keep contacts, companies, and notes current, and look up current SOFR, Prime, and Treasury rates, all within your own Lev permissions.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Lev**.
3. Click **Install**, then complete the Lev sign-in prompt in your browser.

Or run `/add-plugin lev` in chat.

## MCP

```json
{
  "mcpServers": {
    "lev": {
      "type": "http",
      "url": "https://mcp.lev.com/mcp",
      "auth": {
        "CLIENT_ID": "FPVfGZHwa9wvqhLwmXiaZyJPEjnaVAZB",
        "scopes": ["openid", "email"]
      }
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) against Lev's Auth0 authorization server at `auth.lev.com`. There is no token to paste: the plugin ships the public OAuth client ID that Lev publishes for Cursor in its [MCP setup guide](https://www.lev.com/docs/build/mcp/setup), because Lev's authorization server does not accept Dynamic Client Registration. A public client ID needs no client secret. Cursor prompts for Lev sign-in when the plugin connects; each user signs in with their own Lev account, and tool calls run with that user's Lev role and account access.

## Before you connect

You need a Lev account. Sign up at [lev.com](https://www.lev.com). The Lev MCP server is meant for per-user, interactive clients; for backend jobs or headless services Lev points you to its REST API with an API key instead.

What the agent can read and change follows your Lev user's permissions, and a `403` on a tool means your Lev user lacks access to that resource. If you belong to more than one Lev account, `switch_account` pins the session to one of them.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Deals | `list_deals`, `get_deal`, `summarize_deal`, `show_deal`, `search_deal_index`, `list_deal_index_taxonomy`, `list_deal_index_observations`, `list_deal_index_metric_definitions`, `list_deal_memos`, `get_deal_memo`, `view_deal_office_document` | `create_deal`, `update_deal`, `delete_deal`, `move_deal_to_pipeline_status`, `update_deal_index_fact`, `record_deal_facts`, `generate_deal_memo`, `generate_deal_underwriting_model` |
| Documents, vaults & checklists | `list_deal_vaults`, `list_deal_documents`, `get_deal_document`, `browse_deal_vaults`, `get_deal_checklist` | `create_checklist_task`, `update_checklist_task`, `complete_checklist_task` |
| Contacts | `list_contacts`, `get_contact` | `create_contact`, `update_contact`, `unlock_contact` |
| Companies | `list_companies`, `get_company` | `create_company`, `update_company` |
| Notes | `list_notes` | `create_note`, `update_note`, `delete_note` |
| Lenders | `search_lenders`, `get_lender`, `get_lender_recommendations` | `recommend_lenders_for_deal` |
| Placements | `list_placements`, `get_placement` | `create_placement`, `update_placement` |
| Pipelines | `list_pipelines`, `summarize_pipeline` | — |
| Term sheets | `list_term_sheets`, `get_term_sheet`, `summarize_term_sheets` | `create_term_sheet`, `update_term_sheet`, `delete_term_sheet` |
| Market data | `get_base_rates`, `get_asset_types` | — |
| Account | `get_my_profile`, `list_team_members`, `list_available_accounts` | `switch_account` |
| Billing | `get_my_billing_summary` | — |

Lev documents 63 tools across 12 groups at the time of writing. The hosted server is the source of truth for tool names and schemas; see [MCP tools](https://www.lev.com/docs/build/mcp/tools) for the current catalog. Call `get_my_profile` as a read-only smoke test after connecting; it returns your user, active account, available accounts, and subscription.

## Notes

- Some tools spend Lev credits and cannot be undone: `recommend_lenders_for_deal` (about 2,000 credits per run), `unlock_contact` (about 200 credits per masked lender contact), and `generate_deal_memo` and `generate_deal_underwriting_model` (each call starts a new Lev agent run). Lev's tool descriptions tell the agent to confirm the cost with you first; check `get_my_billing_summary` before credit-spending workflows.
- `delete_note` is a hard delete with no undo. `delete_deal` and `delete_term_sheet` are soft deletes that Lev support can reverse.
- Lender directory lookups (`search_lenders`, `get_lender`) have a daily cap that resets once a day; backing off does not help once it is reached.
- `summarize_deal`, `summarize_pipeline`, and `summarize_term_sheets` return narrative text; quantitative claims cite their source document. `show_deal` and `browse_deal_vaults` render interactive cards only on hosts that support MCP Apps and return a text summary elsewhere.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- MCP overview: https://www.lev.com/docs/build/mcp/overview
- MCP setup: https://www.lev.com/docs/build/mcp/setup
- MCP authentication: https://www.lev.com/docs/build/mcp/auth
- MCP tools: https://www.lev.com/docs/build/mcp/tools
- MCP errors & limits: https://www.lev.com/docs/build/mcp/errors-limits
- Plugin source published by Lev: https://github.com/levco/lev-mcp-plugins
- Server URL: https://mcp.lev.com/mcp
- Support: help@lev.com

Logo is Lev's official square mark, from the `levco/lev-mcp-plugins` repository.

## License

MIT
