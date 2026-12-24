# Everyn

Cursor plugin that connects agents to [Everyn](https://www.everyn.ai/) through Everyn's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run AI workflows across entire datasets from Cursor. Use Everyn to enrich, classify, research, and transform CSV rows, monitor runs, and export structured results.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Everyn**.
3. Click **Install**, then complete the Everyn sign-in prompt.

Or run `/add-plugin everyn` in chat.

## MCP

```json
{
  "mcpServers": {
    "everyn": {
      "type": "http",
      "url": "https://mcp.everyn.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Everyn sign-in at `oauth.everyn.ai`. Everyn supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Everyn account.

## What agents can do

| Category | Tools |
| --- | --- |
| Playbooks | `search_playbooks`, `read_playbook`, `prepare_playbook_stage`, `admit_playbook_stage`, `read_playbook_stage_results`, `search_playbook_tasks`, `get_playbook_task`, `prepare_playbook_task` |
| Jobs | `search_jobs`, `get_job`, `save_job` |
| Runs | `start_run`, `get_run`, `get_run_results`, `search_runs`, `cancel_run`, `export_run` |
| Datasets | `search_datasets`, `get_dataset`, `upload_csv` |
| Docs and content | `search_docs`, `get_content` |

## Docs

- Website: https://www.everyn.ai/
- Server URL: https://mcp.everyn.ai/mcp

Logo is the Everyn logo from the vendor's plugin submission.

## License

MIT
