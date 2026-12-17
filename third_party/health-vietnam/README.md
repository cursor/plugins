# Health Vietnam

Cursor plugin that connects agents to [Health Vietnam](https://healthvietnam.com) through its hosted, zero-auth [Model Context Protocol](https://modelcontextprotocol.io/) server (`https://healthvietnam.com/mcp`).

Search evidence-referenced health guides across 15 languages (8 live web editions + 7 gateway locales in the open repository), query a curated medical knowledge graph across 28 specialties and 961 health topics, and run 37 clinical and nutrition calculators (`WHO Asia-Pacific` BMI/TDEE, CKD-EPI 2021 eGFR, ADAG HbA1c, and more). Educational reference only — always consult a licensed clinician for medical decisions.

## Install

1. Open **Cursor Settings → Plugins**.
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
| `search_medical_guides` | Search 2,235+ Markdown clinical guides by keyword or specialty across supported languages |
| `get_medical_knowledge_graph` | Retrieve curated specialty taxonomy, topic relationships, and metadata |
| `list_health_topics` | Browse 961 health topics across 28 clinical specialties |
| `recommend_clinical_tools` | Match clinical questions to relevant calculators and screeners |
| `calculate_health_metric` | Execute 37 evidence-referenced clinical and nutrition calculators |
| `get_clinical_methodology` | Inspect formula citations, clinical thresholds, and scope notes |

## Docs

- Source repository & 5 `SKILL.md` skills: https://github.com/healthvietnam/healthvietnam.com
- MCP documentation: https://github.com/healthvietnam/healthvietnam.com/tree/main/mcp
- Remote endpoint: https://healthvietnam.com/mcp

Logo is the official Health Vietnam organization mark (`https://github.com/healthvietnam.png`).

## License

CC BY 4.0 (Content & Open Knowledge Base — see [LICENSE](LICENSE)).
