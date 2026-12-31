# Arkangel AI

Cursor plugin that connects agents to [Arkangel AI](https://arkangel.ai) through Arkangel AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up ICD-10-CM diagnoses, Colombian medical procedures, billing objections, and clinical calculators for professional review. Do not send patient data.

## Install

Open Cursor Settings -> Plugins, search for **Arkangel AI**, and click **Install**. Or run:

```
/add-plugin arkangel-ai
```

## MCP

```json
{
  "mcpServers": {
    "arkangel-ai": {
      "type": "http",
      "url": "https://arkangel.ai/mcp?src=grok"
    }
  }
}
```

Arkangel AI is a public MCP server. No sign-in required.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_audit_resources` | List Arkangel AI's Spanish and Portuguese pages on medical claims auditing in Colombia, Mexico, Peru, Brazil, and Chile, including tools, regulatory guides, and courses. |
| `search_pages` | Search Arkangel AI's public pages by keyword in English, Spanish, or Portuguese. |
| `get_page` | Get the Markdown summary of one public Arkangel AI page by path or URL. |
| `list_free_tools` | List Arkangel AI's free clinical calculators, medical claims audit tools, and ROI estimators, with their inputs, examples, and page links. |
| `run_free_tool` | Run one read-only Arkangel AI calculator, claims audit tool, or estimator and return its results, warnings, and sources. |
| `search_icd10_codes` | Look up ICD-10-CM diagnosis codes by code or by words in the English title. |
| `search_cups_codes` | Look up Colombian CUPS 2026 procedure codes by code or Spanish words, or check up to 200 public codes for exact matches and duplicates. |
| `search_glosa_codes` | Look up official Colombian billing objection (glosa), return, and response codes by current code, old Resolution 3047 code, or Spanish words. |
| `calculate_glosa_deadlines` | Calculate the legal deadlines in Colombian business days to file supports, return, object to, answer, decide, and pay a medical claim, excluding SOAT and ADRES claims. |
| `lookup_soat_tariffs` | Look up Colombian SOAT tariffs by code or Spanish words with 2025 and 2026 values, or calculate the amounts for a surgical group. |
| `calculate_peru_audit_deadline` | Calculate the deadline of a quality-of-care audit in Peru, in Peruvian business days from the committee's installation date. |
| `search_clinical_tools` | Search Arkangel AI's catalog of more than 800 clinical calculators, risk scores, and scales by name, condition, or specialty. |
| `get_clinical_tool` | Get the full details of one clinical tool, including its inputs, units, ranges, limitations, attribution, review status, and evidence. |
| `run_clinical_tool` | Run one published clinical calculator and return its result, interpretation, warnings, and evidence for validation by a clinician. |

## Docs

- Website: https://arkangel.ai
- MCP server: https://arkangel.ai/mcp?src=grok

Logo is the Arkangel AI logo provided by Arkangel AI.

## License

MIT
