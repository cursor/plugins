# Dover

Cursor plugin that connects agents to [Dover](https://www.dover.com), the recruiting platform and applicant tracking system, through Dover's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Review top applicants, look up candidates, prep for interviews, move candidates through the pipeline, and manage jobs, the careers page, and the hiring team in the signed-in Dover workspace.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Dover**.
3. Click **Install**, then complete the Dover sign-in prompt.

Or run `/add-plugin dover` in chat.

## MCP

```json
{
  "mcpServers": {
    "dover": {
      "type": "http",
      "url": "https://app.dover.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 against Dover with Dynamic Client Registration (DCR). Cursor registers itself and opens a browser window for Dover sign-in when the plugin connects — there is no API key or client ID to configure.

## Before you connect

You need a Dover account. Free workspaces get 50 MCP tool calls per month; Premium workspaces have no monthly limit.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Jobs | List jobs, read and edit job settings and descriptions, create, duplicate, pause, close, or reopen jobs, and edit interview plans |
| Applications | Get the top applicants for a job, read an application and its signals, and see pipeline stats |
| Candidates | Find candidates, read profiles and resumes, add candidates, add notes, move stages, reject, snooze, or mark hired, and merge duplicates |
| Interviews | Get interview prep, list a candidate's interviews, and read or save interview feedback |
| Email | List email templates, preview and send candidate emails, and read a candidate's email history |
| Tags | List, create, apply, and remove candidate tags |
| Workspace | Edit the careers page and job boards, application questions, email, feedback, and offer templates, and invite and manage teammates |

The hosted server is the source of truth for tool names and schemas.

## Notes

- Tool calls run as the Dover user who authorizes the connection and cannot exceed that user's permissions in Dover.
- Read tools don't change anything. Write tools change data in the signed-in workspace; tools that add a job or a candidate show a preview first.

## Docs

- Dover MCP server: https://docs.dover.com/integrations/mcp-server/
- Server URL: https://app.dover.com/mcp
- Support: support@dover.com

## License

MIT
