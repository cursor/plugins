# Beiing Human

Cursor plugin that connects agents to [Beiing Human](https://beiinghuman.com/mcp-connectors/foundation/) through Beiing Human's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Foundation by Beiing Human: ask about your Foundation construction ERP in plain English. AP aging, job cost, WIP schedule, pay applications, POs and payroll.

## Install

Open Cursor Settings -> Plugins, search for **Beiing Human**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin beiing-human
```

## MCP

```json
{
  "mcpServers": {
    "beiing-human": {
      "type": "http",
      "url": "https://foundation.mcp.beiinghuman.com/mcp"
    }
  }
}
```

Beiing Human requires OAuth sign-in with a Beiing Human account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `foundation_health` | Check the Foundation connection, including which modules the login can read, active safety settings, and available writes. |
| `payroll_discover_schema` | List payroll-related tables and columns without returning row values. |
| `payroll_find_employee` | Match a person to a payroll record by name, address, or the last four digits of an SSN, returning masked identifiers and department. |
| `payroll_list_employees` | List current employees with their department, union, trade, status, and hire and termination dates. |
| `payroll_time_off` | Get time off accrued, used, carried over, adjusted, and available for each employee on each paycheck. |
| `payroll_list_employee_deductions` | List an employee's existing deductions, such as garnishments, levies, support orders, and wage assignments. |
| `payroll_get_pay_schedule` | Get pay frequency and projected paydays after a given date. |
| `payroll_get_pay_period_earnings` | Get gross earnings, itemized deductions, and disposable earnings per pay period. |
| `payroll_get_work_locations` | Get hours worked by jobsite city for a date range. |
| `payroll_get_withholding_history` | Get the amounts withheld under an order on each paycheck. |
| `foundation_describe_capabilities` | Show which Foundation modules the company uses and which tools work with each. |
| `ap_list_open_invoices` | List unpaid vendor invoices with open balances, aging buckets, and retainage held. |
| `ap_get_invoice` | Get one AP invoice in full, including its cost distribution and every payment applied to it. |
| `ap_find_vendor` | Look up vendors by number or name, with the amount owed, insurance and workers' comp expiration dates, and default cost class. |
| `ap_check_vendor_compliance` | Find vendors whose insurance or workers' comp certificate has expired or will soon expire, with their open balances. |
| `ap_vendor_notes` | Read the notes on a vendor's record in Foundation. |
| `ap_get_invoice_documents` | List the documents attached to one AP invoice and show where it stands in approval routing. |
| `ap_get_invoice_document_file` | Get a short-lived download link for an AP invoice's document file. |
| `ap_list_invoice_routing` | List unposted AP invoices in approval routing, with status, who each is waiting on, and the last decision. |
| `ap_get_approval_history` | Show who approved, revised, or rejected AP invoices and when, with the notes they left. |
| `ap_pending_approvals` | Show the AP invoices waiting on each approver, their amounts, and how long they have waited. |
| `ap_list_routing_users` | List the Foundation users an AP invoice can be routed to for approval. |
| `ar_aging_report` | Get Foundation's AR Aging report, with totals by customer and retainage in its own column. |
| `ar_payment_history` | Show how quickly each customer pays and project when open receivables should come in. |
| `ar_list_open_invoices` | List open customer invoices with balance due, retainage held, cash, discounts, adjustments, and days past due. |
| `ar_get_retainage` | Get retainage billed, received, adjusted, and still held, summarized by job and customer. |
| `ar_list_pay_applications` | List current and posted AIA pay applications for each job. |
| `ar_get_pay_application` | Get one AIA pay application with its G702 summary and G703 continuation sheet. |
| `ar_find_customer` | Look up customers by number or name, with contact details, credit limit, terms, and what each owes. |
| `jc_list_jobs` | Find jobs by number, name, status, or customer, with contract value, schedule dates, and site address. |
| `jc_get_job_summary` | Get the work-in-progress summary for one job, including contract, billing, cost, budget, commitments, and over or under billing. |
| `jc_wip_schedule` | Get the WIP schedule across jobs, with sorting, grouping, and totals. |
| `jc_get_job_costs` | Get cost detail for a job by cost class, cost code, or phase, with budget variance where a budget exists. |
| `po_list_commitments` | List purchase orders and subcontracts by job or vendor, with amounts invoiced and remaining. |
| `po_get_commitment` | Get one purchase order or subcontract in full, including line items, cost distribution, change orders, and invoiced amounts. |
| `jc_list_change_orders` | List change orders on jobs, purchase orders, and subcontracts. |
| `foundation_list_reference` | Get one Foundation reference list, such as cost codes, phases, GL accounts, payment terms, or project managers. |
| `ap_get_payment_status` | Check the payment status of up to 100 AP invoices at once. |
| `ap_find_checks` | Find AP payments by number, vendor, or date range, with the invoices each one paid. |
| `ap_pay_when_paid` | List open vendor invoices on jobs where the client has paid the matching invoice. |
| `pr_list_timecards` | List hours worked by employee, job, cost code, date, union, or trade. |
| `gl_account_activity` | Get net general ledger activity for account ranges over a date range, with optional grouping. |
| `gl_balances` | Get general ledger balances by account as of a date. |
| `cash_list_accounts` | List cash accounts with book balance, unreconciled items, and last reconciliation date. |
| `cash_reconciliation_status` | Show where a bank account's reconciliation stands at a statement date, including outstanding items. |
| `cash_match_statement` | Match bank statement lines to outstanding items in Foundation's cash register without writing anything. |
| `jc_cost_summary` | Summarize job cost across all jobs by cost class over a date range, split into direct and overhead jobs. |
| `pr_hours_summary` | Summarize payroll hours, headcount, and active jobs with labor for a date range. |
| `payroll_summary` | Summarize company-wide gross earnings, employee withholding, and voluntary deductions by check date, month, or employee. |
| `foundation_run_report` | Compute a full report for one period from a definition, with optional comparison to the prior period. |
| `po_list_staged_commitments` | List purchase orders, subcontracts, and change orders sent to Foundation and whether each is waiting, created, withdrawn, or rejected. |
| `foundation_report_problem` | Send Beiing Human a report about a wrong, incomplete, or confusing answer from the connection. |

## Docs

- Website: https://beiinghuman.com/mcp-connectors/foundation/
- MCP server: https://foundation.mcp.beiinghuman.com/mcp

Logo is the Beiing Human logo provided by Beiing Human.

## License

MIT
