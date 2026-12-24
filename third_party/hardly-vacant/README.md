# Hardly Vacant

Cursor plugin that connects agents to [Hardly Vacant](https://hardlyvacant.com) through Hardly Vacant's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Property management MCP server for Hardly Vacant. Check vacant units, rents, past-due tenant balances, expiring leases, open maintenance tickets, vendors, bills, and owner statements directly from Grok, Grok Bot, or Cursor. Supports role-scoped OAuth 2.1 with read-only or.

## Install

In Cursor, open **Settings -> Plugins**, search for **Hardly Vacant**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin hardly-vacant
```

## MCP

```json
{
  "mcpServers": {
    "hardly-vacant": {
      "type": "http",
      "url": "https://mcp.hardlyvacant.com/mcp"
    }
  }
}
```

Hardly Vacant supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Hardly Vacant account.

## What agents can do

| Tool |
| --- |
| `get_account` |
| `get_application` |
| `get_bank_account` |
| `get_bank_reconciliation` |
| `get_bank_transaction` |
| `get_bill` |
| `get_document` |
| `get_inspection` |
| `get_journal_entry` |
| `get_lead` |
| `get_lease` |
| `get_ledger_entry` |
| `get_listing` |
| `get_maintenance_ticket` |
| `get_message` |
| `get_owner` |
| `get_owner_statement` |
| `get_payout` |
| `get_property` |
| `get_property_ownership` |
| `get_recurring_charge` |
| `get_security_deposit` |
| `get_showing` |
| `get_tenant` |
| `get_unit` |
| `get_vendor` |
| `late_tenants` |
| `lease_end` |
| `list_accounts` |
| `list_applications` |
| `list_bank_accounts` |
| `list_bank_reconciliations` |
| `list_bank_transactions` |
| `list_bills` |
| `list_documents` |
| `list_inspections` |
| `list_journal_entries` |
| `list_leads` |
| `list_leases` |
| `list_ledger_entries` |
| `list_listings` |
| `list_maintenance_tickets` |
| `list_messages` |
| `list_owner_statements` |
| `list_owners` |
| `list_payouts` |
| `list_properties` |
| `list_property_ownership` |
| `list_recurring_charges` |
| `list_security_deposits` |
| `list_showings` |
| `list_tenants` |
| `list_units` |
| `list_vendors` |
| `open_tickets` |
| `property_spend` |
| `search_tenants` |
| `tenant_balance` |
| `vacant_units` |
| `vendor_paid` |
| `waiting_on` |

## Docs

- Website: https://hardlyvacant.com
- MCP Server: https://mcp.hardlyvacant.com/mcp

Logo is the Hardly Vacant logo from the vendor's plugin submission.

## License

MIT
