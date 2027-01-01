# Installments.com

Cursor plugin that connects agents to [Installments.com](https://installments.com) through Installments.com's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Installments.com is an AI-native financing search engine and agent discovery infrastructure built for humans and AI agents. Its free, public, read-only MCP server lets Grok search and compare published terms (APR ranges, amounts, terms, fees, state availability) from 837 U.S. installment-loan, personal-loan and Buy Now, Pay Later (BNPL) providers, list high-cost or tribal-lender labels, and compare up to 5 providers side by side, with source URLs and checked dates. Informational directory only; not a lender or broker.

## Install

In Cursor Settings -> Plugins, search for Installments.com, click Install, and complete any sign-in prompt.

Or run `/add-plugin installments-com`.

## MCP

```json
{
  "mcpServers": {
    "installments-com": {
      "type": "http",
      "url": "https://installments.com/mcp"
    }
  }
}
```

Installments.com is a public, read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_providers` | List every provider in the Installments.com database whose published amount, term, type, state and credit-band ranges fit the given criteria. Preferred for smaller responses: pass legacy_ids=false (20 rows per page, smaller responses) and call list_flag_ids for complete flag id lists; the default *_ids lists are deprecated (sunset 2027-02-22). Returns count_line (the same header as the text, e.g. '165 of 217 providers meet these filters. ...') and compact rows: go_url (https://installments.com/go/<id>?src=mcp: the provider link, which goes through installments.com, counts the click and redirects to the provider's official_url, which get_provider returns), APR and amount/term ranges, apr_max_published, a high-cost flag when published APR can be 36% or higher (with example_apr), evidence_state (the state named in the high-cost evidence quote; null if none), evidence_state_differs, a tribal-lender flag, tribal_notices (each notice with the ids it applies to), flag_counts for all matches (high_cost, tribal_lender, apr_max_unpublished, apr_no_max, relies_on_unpublished, and evidence_state_differs with a state; the ids behind a count come from flag_list=<name>, paged with flag_offset), the deprecated match-wide high_cost_ids, tribal_lender_ids, apr_max_unpublished_ids and apr_no_max_ids lists (sent by default until 2027-02-22, then named in removed_keys; deprecations on every page gives the sunset and replacement; never cut short: a list that cannot fit under the size cap is null and named in legacy_ids_incomplete, which points to list_flag_ids; do not treat a missing list as empty (a null list is not empty either)), page_high_cost_ids and page_tribal_lender_ids for the rows on this page, and one advertiser disclosure line. apr_no_max: true (only on such rows) means the provider publishes a minimum APR but no maximum; filter with apr_no_max='exclude' or 'only'. explain_ids=[id,...] says why each id is excluded (excluded: id, name, reasons) or where it is (explain_matched); a name filter also lists up to 5 name matches excluded by other filters. count_line equals text line 1 exactly. Validation errors (isError true, text 'Invalid arguments: ...') carry error, the disclosure and the is_* flags but no count_line. evidence_state_differs is always present: true when you passed a state and evidence_state is a different state, false when it is the same state, null when you passed no state or evidence_state is null. Results are paged: up to 20 per page by default (fewer while the deprecated lists are sent; see page_limited). count.shown is the total number of matches; call again with offset=count.next_offset until it is null. limit above 20 (up to 100) returns ids only (with page_high_cost_ids / page_tribal_lender_ids), no rows and no go_url (links: https://installments.com/go/<id>?src=mcp). Every response stays under 19,500 bytes; a page that would be larger returns fewer rows or ids and says so on the first line (e.g. 'This page returned 19 of the 20 requested to stay under the size limit; continue from count.next_offset = 39.'), in count.page_limited and in page_limited. When the user asks for an overview or which options need care, call with summary=true first (count, flag_counts, excluded_by and the disclosure, no rows; about 3 to 4 KB with legacy_ids=false, about 12 to 17 KB by default while the deprecated lists are sent), then flag_list=<name> for the flagged ids and page through provider rows with limit/offset only as needed. count.relies_on_unpublished counts matches that meet a criterion only because its range is unpublished; require_published=[...] leaves them out. NO MAX APR in a text row (apr_no_max: true) labels a published minimum APR with no published maximum (label only; not high_cost). When a state is given, published state minimum/maximum amounts and state term ranges are applied; a compact row carries state_term only when that state has its own published term range (e.g. NetCredit TX 12-60 months). This is not a recommendation, not an offer of credit, and not a match of a user to a provider. Do not send personal information. |
| `list_flag_ids` | Return the complete flagged id lists for the same filters as search_providers, always complete across pages and always under the 19,500-byte cap. This is the dedicated replacement for the deprecated high_cost_ids, tribal_lender_ids, apr_max_unpublished_ids and apr_no_max_ids keys on search pages (those keys stay on search pages until 2027-02-22 when they fit). Omit flag to pack all four complete legacy lists on one page when they fit; if they do not, a *_ids key appears only for lists that are complete on this page, a paged slice (if any) is in ids, and you continue with start_flag=next_flag and offset=next_offset until both are null. Pass flag=<name> for one list (high_cost, tribal_lender, apr_max_unpublished, apr_no_max, or the other flag_counts names), paged by offset (200 ids per call by default). A *_ids key is never a short array: it is present only when that list is complete on this page. Do not treat a missing key as empty. Ids are in structuredContent; the text is a short count line. Published ranges, not an offer of credit. |
| `compare_providers` | Compare 1 to 5 providers side by side by id (ids from search_providers or get_provider); with one id it checks that provider against amount, term_months and state. Returns each provider's published APR, amount range (with state limits when state is given), terms (with term_range_for_state when state is given), fees, high-cost flag, basis, evidence_state (the state named in the high-cost evidence quote; null if none), evidence_state_differs, tribal-lender flag and notice, checked_date, official_url and go_url (https://installments.com/go/<id>?src=mcp, a click-counting link through installments.com to official_url), plus published_criteria_status (MATCH, NO_MATCH, or UNKNOWN - published ranges only; never borrower eligibility, pre-qualification, credit approval, personalized matching, recommendations, or financial advice) with reasons when amount, term_months or state is given (same filter rules as search_providers; unpublished ranges yield UNKNOWN and do not exclude; deprecated alias eligible_for_criteria retained for backward compatibility), and apr_no_max. Rows keep the order of the ids. count_line is exactly text line 1, including its 'Criteria: ...' suffix (validation errors have no count_line). Not a ranking or recommendation; do not call any provider the best. evidence_state_differs is always present: true when you passed a state and evidence_state is a different state, false when it is the same state, null when you passed no state or evidence_state is null. |
| `get_provider` | Return one provider by its id (for example 'sofi' or 'klarna'): the full object with the official_url and go_url (https://installments.com/go/<id>?src=mcp, a click-counting link through installments.com to official_url), published APR and amount/term ranges, apr_no_max, fees, notes, sources, high-cost flag, basis and evidence (quote, URL, state, example_apr), evidence_state, tribal notice, and the advertiser disclosure. evidence_state_differs is always present: true when you passed a state and evidence_state is a different state, false when it is the same state, null when you passed no state or evidence_state is null. Pass state to also get that state's amount range (state_amount), term range (state_term) and whether the state is excluded (available_in_state). Some providers also have regional_rate_sheets (a per-market sheet under another brand; get_provider only). For a full criteria check use compare_providers with one id. Ids come from search_providers. Not a recommendation. |
| `list_states` | List the USPS state codes (including DC) accepted by search_providers. |
| `list_types` | List product type ids and credit-band ids accepted by search_providers. Do not send personal information. |

## Docs

- Website: https://installments.com
- MCP server (installments-com): https://installments.com/mcp

Logo is the Installments.com logo from the vendor's plugin submission.

## License

MIT
