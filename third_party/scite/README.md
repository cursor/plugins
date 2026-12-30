# Scite

Cursor plugin that connects agents to [Scite](https://www.scite.ai) through Scite's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Research, verify, and analyze peer-reviewed science at scale. Scite equips agents with Smart Citations (verbatim supporting, contrasting, and mentioning statements), retraction and editorial-notice checks, claim verification, hallucination-proof reference auditing, full-text reading, citation graphs, bibliometrics, Collections, alerts, and clean BibTeX/APA/RIS exports, plus ClinicalTrials.gov, patents, research grants, and FDA/MHRA drug and device databases.

## Install

Open Cursor Settings -> Plugins, search for **Scite**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin scite
```

## MCP

```json
{
  "mcpServers": {
    "scite": {
      "type": "http",
      "url": "https://api.scite.ai/mcp"
    }
  }
}
```

Scite supports dynamic client registration (OAuth 2.1), so there is no client ID or API key to configure. Each person signs in with their own Scite account.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_literature` | Search peer-reviewed literature. |
| `citation_graph` | Explore the citation graph around a paper. |
| `bibliometrics` | Get bibliometric data for research output. |
| `citation_dynamics` | See how citations of a paper change over time. |
| `get_citation_statements` | Get the statements that support, contrast, or mention a paper. |
| `get_pdf_link` | Get a link to a paper's PDF. |
| `read_fulltext` | Read the full text of a paper. |
| `verify_papers` | Check that references are real and look for retractions and editorial notices. |
| `check_claim` | Check a claim against the literature. |
| `bibliography` | Export references in formats such as BibTeX, APA, and RIS. |

Scite also has tools for collections, alerts, notes, files, and assistant sessions.

## Docs

- Website: https://www.scite.ai
- MCP server: https://api.scite.ai/mcp

Logo is the Scite logo from the vendor's plugin submission.

## License

MIT
