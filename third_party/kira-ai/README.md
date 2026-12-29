# Kira-AI

Cursor plugin that connects agents to [Kira-AI](https://getkira.com) through Kira-AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Prepare first-round voice interviews, invite candidates and read their assessments. Kira-AI speaks with each candidate and compares the answers with your criteria. A person makes every hiring decision.

## Install

Open Cursor Settings -> Plugins, search for **Kira-AI**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin kira-ai`.

## MCP

```json
{
  "mcpServers": {
    "kira-ai": {
      "type": "http",
      "url": "https://app.getkira.com/mcp?auth=oauth"
    }
  }
}
```

Kira-AI supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Kira-AI account.

## What agents can do

| Tool |
| --- |
| `create_vacancy` |
| `delete_vacancy` |
| `draft_vacancy_plan` |
| `get_candidate_assessment` |
| `get_vacancy` |
| `invite_candidates` |
| `list_completed_interviews` |
| `list_vacancies` |
| `prepare_interview` |
| `replace_vacancy_link` |
| `set_vacancy_status` |
| `update_vacancy` |

## Docs

- Website: https://getkira.com
- MCP Server URL: `https://app.getkira.com/mcp?auth=oauth`

Logo is the Kira-AI logo from the vendor's plugin submission.

## License

MIT
