# QuickBooks Desktop via Conductor

Cursor plugin that connects agents to [QuickBooks Desktop via Conductor](https://conductor.is) through QuickBooks Desktop via Conductor's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

The best QuickBooks Desktop MCP server on the planet: every operation on every record type. Search every transaction, run reports, and create invoices, bills, and payments live in your company file. Works with QuickBooks Enterprise, Premier, Pro, and Accountant. Conductor is built for speed and stability, and nearly 2,000 businesses rely on it to connect QuickBooks Desktop.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **QuickBooks Desktop via Conductor**.
3. Click **Install**, then complete the Conductor sign-in prompt.

Or run `/add-plugin quickbooks-desktop-via-conductor` in chat.

## MCP

```json
{
  "mcpServers": {
    "quickbooks-desktop-via-conductor": {
      "type": "http",
      "url": "https://mcp.conductor.is/"
    }
  }
}
```

QuickBooks Desktop via Conductor supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Conductor account.

## What agents can do

| Category | Tools |
| --- | --- |
| Company & Search | `describe_operation`, `execute`, `get_company_info`, `get_record`, `search_transactions`, `set_custom_fields` |
| Reports | `run_aging_report`, `run_custom_detail_report`, `run_custom_summary_report`, `run_detail_report`, `run_report`, `run_summary_report` |
| List Records & Transactions | `list_accounts`, `list_bill_check_payments`, `list_bills`, `list_checks`, `list_classes`, `list_company_files`, `list_credit_card_charges`, `list_credit_memos`, `list_customers`, `list_deposits`, `list_estimates`, `list_inventory_assembly_items`, `list_inventory_items`, `list_invoices`, `list_item_receipts`, `list_journal_entries`, `list_non_inventory_items`, `list_other_charge_items`, `list_payments_to_deposit`, `list_purchase_orders`, `list_received_payments`, `list_records`, `list_sales_orders`, `list_sales_receipts`, `list_service_items`, `list_vendor_credits`, `list_vendors` |
| Create Records & Transactions | `create_account`, `create_bill`, `create_bill_check_payment`, `create_check`, `create_customer`, `create_deposit`, `create_invoice`, `create_journal_entry`, `create_received_payment`, `create_record`, `create_vendor` |
| Update, Void & Delete | `update_account`, `update_bill`, `update_check`, `update_customer`, `update_deposit`, `update_invoice`, `update_journal_entry`, `update_received_payment`, `update_record`, `delete_transaction`, `void_transaction` |

## Docs

- Website: https://conductor.is
- Server URL: https://mcp.conductor.is/

Logo is the QuickBooks Desktop via Conductor logo from the vendor's plugin submission.

## License

MIT
