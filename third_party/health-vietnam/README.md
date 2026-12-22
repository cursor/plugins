# Health Vietnam

Cursor plugin that connects agents to [Health Vietnam](https://healthvietnam.com) through its hosted, zero-auth [Model Context Protocol](https://modelcontextprotocol.io/) server (`https://healthvietnam.com/mcp`).

Search evidence-referenced health guides across 8 live languages (plus 7 additional reference locales in the 15-locale open repository), query a curated medical knowledge graph across 28 specialties and 961 health topics, look up 134,700+ Vietnam medical facilities and BHYT registries, and run 60 validated clinical calculators and 52 health quiz methodologies. Educational reference only — always consult a licensed clinician for medical decisions and avoid sending personally identifiable health information (PHI).

## Install

1. Open **Cursor Settings > Plugins**.
2. Search for **Health Vietnam**.
3. Click **Install**. No API key or login is required.

Or run `/add-plugin health-vietnam` in chat.

## MCP

```json
{
  "mcpServers": {
    "health-vietnam": {
      "type": "http",
      "url": "https://healthvietnam.com/mcp"
    }
  }
}
```

## Tools

| Tool | Purpose |
| --- | --- |
| `search_medical_guides` | Search evidence-referenced medical guides across 8 live site languages |
| `get_medical_knowledge_graph` | Retrieve curated specialty taxonomy, topic relationships, and metadata |
| `search_medical_hubs` | Browse structured specialty hubs and medical topic clusters |
| `list_health_topics` | Browse 961 health topics across 28 clinical specialties |
| `recommend_clinical_tools` | Match clinical questions to relevant calculators and validated screeners |
| `calculate_health_metric` | Execute 60 validated clinical and nutrition calculators (WHO Asia-Pacific BMI/TDEE, CKD-EPI 2021 eGFR, ADAG HbA1c, AHA PREVENT, etc.) |
| `get_clinical_methodology` | Inspect formula citations, clinical thresholds, and scope notes for all 60 calculators |
| `get_health_quiz_methodology` | Inspect scoring models, clinical clusters, and red-flag rules for 52 interactive health quizzes |
| `search_medical_directory` | Search 134,700+ Vietnam hospitals, clinics, pharmacies, and 5,900+ BHYT facilities |
| `calculate_vn_salary_benefits` | Compute 2026 Vietnam healthcare Gross/Net salary, PIT, and BHXH deductions |
| `search_healthcare_jobs` | Search verified Vietnam healthcare job postings |
| `get_career_knowledge_graph` | Explore Vietnam healthcare career paths, salary benchmarks, and licensure factors |

## Docs

- Source repository & 5 `SKILL.md` skills: https://github.com/healthvietnam/healthvietnam.com
- AI Agent & MCP portal: https://healthvietnam.com/en/ai-agent
- MCP documentation: https://github.com/healthvietnam/healthvietnam.com/tree/main/mcp
- Remote endpoint: https://healthvietnam.com/mcp

Logo is the official Health Vietnam organization mark (`https://github.com/healthvietnam.png`).

## License

CC BY 4.0 (Content & Open Knowledge Base — see [LICENSE](LICENSE)). Live public MCP fair-use tier is for non-commercial interactive use with canonical HTML attribution; see https://healthvietnam.com/en/ai-agent#licensing for commercial licensing.
