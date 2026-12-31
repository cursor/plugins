# Čtení Faktur

Cursor plugin that connects agents to [Čtení Faktur](https://ctenifaktur.cz) through Čtení Faktur's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Čtení Faktur reads Czech invoices, receipts and bank statements and turns them into data accounting software can import. Ask about your documents right from the chat: supplier, invoice number, variable symbol, total and due date, or a statement's balances and transactions. You can also send a document or statement from a public link for processing and check your remaining credits. You sign in with your own account and choose which workspaces the assistant may use. The free plan includes 20 documents a month.

## Install

Open Cursor Settings -> Plugins, search for **Čtení Faktur**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin cteni-faktur
```

## MCP

```json
{
  "mcpServers": {
    "cteni-faktur": {
      "type": "http",
      "url": "https://ctenifaktur.cz/api/mcp"
    }
  }
}
```

Čtení Faktur requires OAuth sign-in with a Čtení Faktur account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_workspaces` | List the workspaces this connection can access. |
| `list_accounting_units` | List the accounting entities in a workspace. |
| `list_documents` | List stored documents newest first, with their metadata and IDs. |
| `get_credits` | Check how many processing credits remain, split into plan credits and purchased credits. |
| `upload_invoice` | Upload an invoice or receipt as a PDF, photo, or ISDOC file for processing, which uses credits. |
| `upload_bank_statement` | Upload a bank statement as a PDF, photo, CSV, camt.053 XML, or BEST file for processing, which uses credits. |
| `get_batch` | Check the processing status of uploaded files, with failure reasons and the IDs of the resulting documents. |
| `get_document` | Get the data extracted from one document, such as supplier, amounts, and due dates. |
| `list_bank_statements` | List stored bank statements newest first, with account, period, statement number, and transaction count. |
| `get_bank_statement` | Get one bank statement's account, period, currency, opening and closing balances, totals, and transactions. |
| `propose_payment_document` | Propose an existing or newly uploaded accounting document for a payment, for an accountant to confirm or reject. |
| `list_payments` | List an accounting entity's payments for a period, with their status and assigned or proposed documents. |
| `get_payment` | Get one payment with its assigned, proposed, and rejected documents, note, comments, and who would receive a document request. |
| `find_documents_for_payment` | Find documents that fit a payment, with the closest amount and date first. |
| `list_unpaired_documents` | List documents issued in a period that have no matching payment. |
| `run_pairing` | Match documents to statement payments for a period, assigning clear matches, applying enabled rules, and proposing the rest. |
| `set_payment_document` | Assign an existing document to a payment and close the payment. |
| `mark_payments_no_document` | Mark up to 25 payments as not requiring a document, with one shared reason. |
| `reopen_payments` | Undo the decisions on up to 25 payments, including assigned documents and no-document markings. |
| `set_payment_note` | Write, replace, or delete an internal note on a payment that the client cannot see. |
| `post_payment_comment` | Post a comment on a payment or ask clients for a document, sent immediately in the user's name. |
| `list_payment_rules` | List the rules an accounting entity uses to match recurring payments. |
| `preview_payment_rule` | Preview the payments in a period that a rule would catch, without saving anything. |
| `save_payment_rule` | Save a new payment rule or overwrite an existing one, leaving it disabled until someone enables it in the app. |

## Docs

- Website: https://ctenifaktur.cz
- MCP server: https://ctenifaktur.cz/api/mcp

Logo is the Čtení Faktur logo provided by Čtení Faktur.

## License

MIT
