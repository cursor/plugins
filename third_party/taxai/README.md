# TaxAI

Cursor plugin that connects agents to [TaxAI](https://taxai.tech/) through TaxAI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

TaxAI calculates UAE VAT and corporate tax from figures you supply. With read-only authorization, it summarizes payments, reviews company books and shows upcoming compliance deadlines.

## Install

Cursor Settings -> Plugins, search for TaxAI, Install, complete the sign-in prompt; or `/add-plugin taxai`.

## MCP

```json
{
  "mcpServers": {
    "taxai": {
      "type": "http",
      "url": "https://mcp.taxai.tech/mcp"
    }
  }
}
```

TaxAI supports dynamic client registration, so there is no client ID or API key to configure. Tax calculations are available without signing in. For company data, each person signs in with their own account.

## What agents can do

### Tax calculations

| Tool | Description |
| --- | --- |
| `estimate_corporate_tax` | Estimate UAE corporate tax for a tax period, including Small Business Relief and free zone rules. |
| `assess_vat_registration` | Check whether a business must, may, or need not register for UAE VAT. |
| `compute_vat_return` | Calculate net UAE VAT for a period from output and input VAT. |
| `books_tax_return` | Read VAT or corporate tax estimates and review history for a period. |
| `compliance_calendar` | List upcoming UAE FTA deadlines for a company. |

### Account and companies

| Tool | Description |
| --- | --- |
| `whoami` | Show the signed-in TaxAI user. |
| `list_companies` | List the companies the signed-in user owns or can access. |
| `get_company` | Get one company's details, including tax registration and financial year end. |
| `get_company_logo` | View a company's logo. |
| `list_company_access` | List the users who have access to a company. |

### Books and documents

| Tool | Description |
| --- | --- |
| `books_settlements` | Read a company's settlement register with aging, payment splits, and unapplied balances. |
| `books_filing_inbox` | List assigned VAT and corporate tax work, deadlines, and FTA response dates. |
| `books_month_close` | Read month-end close status, evidence, blockers, and available archived reports. |
| `books_financial_statements` | Read provisional financial statements, the trial balance, and posted journal details. |
| `books_summary` | Summarize a company's cash flows, revenue, review status, and provisional tax estimates. |
| `list_transactions` | List a company's recorded transactions. |
| `books_audit_history` | Read a company's recent audit history. |
| `download_ledger` | Get an audit-ready CSV ledger for a company. |
| `payment_report` | Report imported Stripe, Polar, and Lemon Squeezy sales, refunds, fees, and net amounts. |
| `working_papers` | Generate corporate tax and VAT working papers from the books. |
| `list_receipts` | List a company's receipts and their extracted suggestions. |
| `get_receipt` | Read the extracted data and unconfirmed suggestions for one receipt. |
| `cash_flow_forecast` | Read cash flow scenarios based on three completed months of reviewed activity. |
| `list_bank_connections` | List a company's bank feed connections and the available providers. |
| `download_source_document` | Get an original statement or receipt file up to 512 KiB. |

### Customers, invoices and notifications

| Tool | Description |
| --- | --- |
| `notification_schedule` | Calculate the FTA reminder schedule for a company. |
| `list_customers` | List a company's customers and their outstanding invoice balances. |
| `get_customer` | Read one saved customer. |
| `list_business_invoices` | List draft, issued, and void invoices with their payment balances. |
| `get_business_invoice` | Read one saved invoice and its payment status. |
| `list_invoice_payments` | List the verified payment history for an invoice. |
| `invoicing_capabilities` | Check whether invoice email delivery is configured. |
| `download_invoice_document` | Get a printable HTML copy of a saved invoice. |

### Billing

| Tool | Description |
| --- | --- |
| `company_billing_access` | Show which paid capabilities are available to a company. |
| `list_plans` | List TaxAI's public billing plans. |
| `list_billing_accounts` | List the signed-in user's individual and firm billing workspaces. |
| `get_subscription` | Get the subscription, access mode, and entitlements for a billing account. |
| `read_billing_workspace` | Read the business identity, members, or managed companies of a billing account. |
| `preview_billing_change` | Preview the price, proration, and effective date of a plan or capacity option. |

## Docs

- Website: https://taxai.tech/
- Server URL: https://mcp.taxai.tech/mcp

Logo is the TaxAI logo from the vendor's plugin submission.

## License

MIT
