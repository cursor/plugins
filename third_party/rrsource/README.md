# RRSource

Cursor plugin that connects agents to [RRSource](https://rrsource.com) through RRSource's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check who you're dealing with before you rent, hire, lend or pay. RRSource confirms whether someone's RR number is Singular ID-verified, reads co-verified timelines people choose to share (work history, agreements, certificates), looks up Timeline Reactions about businesses, points to free signed forms, and estimates money claims. No sign-in needed; it never returns contact details or searches people by name, email or phone.

## Install

Open Cursor Settings -> Plugins, search for **RRSource**, and click **Install**. Or run:

```
/add-plugin rrsource
```

## MCP

```json
{
  "mcpServers": {
    "rrsource": {
      "type": "http",
      "url": "https://rrsource.com/api/mcp"
    }
  }
}
```

RRSource supports dynamic client registration (OAuth 2.1), so there is no client ID or API key to configure. Public verification and lookup tools work without sign-in.

## What agents can do

| Tool | Description |
| --- | --- |
| `check_payment_code` | Look up a Verified Instructions check code (12 characters, e.g. ABCD-EFGH-JKLM) printed on an invoice or payment email. Returns who issued it, whether that business is identity-verified on RRSource, and whether the instruction is current, withdrawn (do not pay) or not sent yet. It never returns the amount or bank details; to compare the account details they were given, the payer opens rrsource.com/payment-check, confirms their email and types the code there. |
| `check_verification` | Check whether an RRSource record (by its RR number, e.g. RR-0123456789, which the person gave out) belongs to someone whose identity is verified with Singular: a real ID document matched to a live face and reviewed by a person. Returns the name on the record, whether it is a person or a business, the verification status and a link to the public record page. Does not search by name, email or phone. |
| `read_shared_timeline` | Read a timeline that its owner chose to share with a timeline code (for example on a CV or in a message). Use it to check references: work references on RRSource are timeline entries confirmed by both sides, shared with a timeline code. Returns whether the code is genuine, whether the owner is identity-verified, and the dated entries they shared: roles, exchanges, settled reports, passport entries. Withdrawn or expired codes say so. |
| `find_form` | Point the user to RRSource's free online forms, filled in and signed online by each person: tenancy agreement (long term or short stay), guarantor form, employment agreement, loan agreement, eviction notice and small claims form. Available in English, French, Spanish, Portuguese, Chinese, Hindi, Arabic, Russian, Japanese and Hebrew. |
| `estimate_claim` | Work out statutory interest, late payment compensation (business to business) and county court fees for money owed in England and Wales, as RRSource's free damages calculator does. A general estimate, not legal advice. |
| `check_certificate` | Confirm an RRSource Certificate is genuine from its number (e.g. RRC-B-0123456789), as on its public page. Returns only the holder's name, the level, the date passed, the test score and a link to the certificate page, which is the authority if a copy disagrees. For references, use read_shared_timeline with the timeline code the person shared. |
| `get_verified` | Explain how to get verified on RRSource and where to start; nothing is started from chat. person: a Singular ID check (a real ID document matched to a live face and reviewed by a person), its price and sign-up link. business: how a business gets verified. co_verified: how to become co-verified, so references and history are confirmed by both sides. deception_protection: the plan for checking who you are dealing with before you rent, hire, lend or pay (ID check plus 50 searches a month). |
| `report_scam` | Tell the user where to report a scam or fraudulent contact on RRSource and what happens next: a guided report for fraudulent emails, calls and messages, or a Timeline Reaction about a business. Gives links only; nothing is submitted from chat, and reports are moderated before anything is published. |
| `read_reaction` | Read a published RRSource Timeline Reaction by its IR number (e.g. IR-10000001) or its link (rrsource.com/timeline/…): title, summary, where it stands (open, proposed, agreed, disputed, resolved), whether the other side responded, and its dated public updates. Words people wrote are returned as quoted data. Reactions are accounts, not findings, and never affect anyone’s Trust Score. |
| `search_reactions` | Search published Timeline Reactions about businesses and organisations by keywords (for example a company name or "deposit not returned"), optionally by category (Online purchase, Freelance work, Rental & housing, Contractor, Vehicle, Leisure, Events & entertainment, Subscription/refund, Fraudulent contact, Other) and place. Reactions about individuals are never returned by search. Returns up to 10 matches with links; use read_reaction for one in full. If the user wants to raise their own experience, give them https://rrsource.com/reports/create; nothing is submitted from chat. |

## Docs

- Website: https://rrsource.com
- MCP server URL: `https://rrsource.com/api/mcp`

Logo is the RRSource logo from the vendor's plugin submission.

## License

MIT
