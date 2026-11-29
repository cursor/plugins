# Teamtailor

Cursor plugin that connects agents to [Teamtailor](https://teamtailor.com), the recruitment platform and applicant tracking system, through Teamtailor's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Work with your recruitment data from Cursor: jobs, candidates, applications, pipelines, meetings, and to-dos in Teamtailor. Ask about open or draft jobs, see how candidates move through pipeline stages, and get summaries of a candidate's profile, application, scorecards, comments, and activity. Agents can also act on it, within your permissions: move applications between stages, add tags, set custom fields, create and complete to-dos, add candidates and comments, and update job postings with screening questions, skills and traits, and interview kits. Everything runs as your Teamtailor user and is recorded in the audit log.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Teamtailor**.
3. Click **Install**, then complete the Teamtailor sign-in prompt. If you belong to several Teamtailor companies, pick the one to connect, then click **Authorize**.

Or run `/add-plugin teamtailor` in chat.

In Grok Bot, open **Settings → Plugins**, install **Teamtailor**, and complete the same Teamtailor sign-in.

## MCP

```json
{
  "mcpServers": {
    "teamtailor": {
      "type": "http",
      "url": "https://mcp.teamtailor.com/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256), refresh tokens, and Dynamic Client Registration. Discovery is at `mcp.teamtailor.com/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`; registration, authorization, and tokens are on `mcp.teamtailor.com`, and sign-in is on `app.teamtailor.com`. Cursor registers itself and prompts for Teamtailor sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Teamtailor account, and the connection has the same access as that user in the selected company. The server advertises the scopes `read`, `write`, `delete`, and `offline_access`.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Teamtailor's registration endpoint accepts localhost and https Cursor callbacks and rejects a custom-scheme URI on its own.

## Before you connect

You need a Teamtailor user account in a company where a Company Admin has activated **MCP** in the Add-on feature center. Under **Settings → Integrations → MCP**, the admin chooses which user roles may connect AI assistants and whether each role gets **Read**, **Create & modify**, or **Delete** access; by default every role has Read only. The agent can only do what both your own Teamtailor permissions and your role's MCP access level allow. If the admin changes those permissions after you connect, you may need to reconnect before they take effect.

## What agents can do

| Area | Read | Create & modify | Delete |
| --- | --- | --- | --- |
| Jobs | `list_jobs`, `get_job`, `get_job_pipeline` | `update_job`, `add_job_question`, `add_job_interview_kit`, `add_job_skill_or_trait` | `remove_job_question`, `remove_job_interview_kit`, `remove_job_skill_or_trait` |
| Candidates | `list_candidates`, `get_candidate`, `list_messages`, `list_comments`, `list_scorecards`, `list_timeline` | `create_candidate`, `add_candidate_to_job`, `add_candidate_comment` | — |
| Applications | `list_applications`, `get_application` | `move_application_to_stage` | — |
| Meetings | `list_meetings`, `get_meeting_event`, `get_meeting_event_transcript` | — | — |
| Questions & interview kits | `list_questions`, `get_question`, `list_interview_kits`, `list_skills_and_traits` | `create_question`, `update_question`, `unarchive_question` | `archive_question` |
| To-dos | `list_todos` | `create_todo`, `update_todo`, `complete_todo` | `delete_todo` |
| Tags & custom fields | `list_tags`, `list_custom_fields` | `add_tag`, `set_custom_field` | `remove_tag` |
| Organization | `list_departments`, `list_divisions`, `list_roles`, `list_locations`, `list_employees` | — | — |

Teamtailor documents 49 actions at the time of writing: 27 read, 16 create & modify, and 6 delete. The hosted server is the source of truth for tool names and schemas; see [Connect an AI assistant to Teamtailor using MCP](https://support.teamtailor.com/en/articles/15842409-connect-an-ai-assistant-to-teamtailor-using-mcp) for the current list. Ask for your draft jobs as a read-only smoke test after connecting; it calls `list_jobs`.

## Notes

- Write tools change live recruitment data. `move_application_to_stage` moves a real candidate through the pipeline, `add_candidate_to_job` places a candidate in the job's Inbox stage and runs any stage automations, `set_custom_field` can clear a value, and `update_job` edits a job posting. Confirm the candidate, job, and stage before approving.
- `add_candidate_comment` posts comments labelled "via AI assistant". `@mentions` are stored as plain text and do not notify anyone.
- `create_candidate` creates a sourced profile only; it does not add the candidate to a job or send any communication.
- Delete tools (`archive_question`, `remove_job_question`, `remove_job_interview_kit`, `remove_job_skill_or_trait`, `remove_tag`, `delete_todo`) are only offered to roles with Delete access. Candidates, jobs, and applications cannot be deleted through the server.
- Tool results can include personal data about candidates, including parsed resumes, messages, and meeting transcripts. Review Teamtailor's [MCP Server Privacy Policy](https://support.teamtailor.com/en/articles/15955588-teamtailor-mcp-server-privacy-policy) and your organization's policies before connecting.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Connect an AI assistant to Teamtailor using MCP: https://support.teamtailor.com/en/articles/15842409-connect-an-ai-assistant-to-teamtailor-using-mcp
- Teamtailor MCP Server Privacy Policy: https://support.teamtailor.com/en/articles/15955588-teamtailor-mcp-server-privacy-policy
- Product announcement: https://www.teamtailor.com/en/productnews/connect-your-ai-assistant-to-teamtailor-with-mcp/
- Server URL: https://mcp.teamtailor.com/mcp

Logo is Teamtailor's official favicon, the pink rounded square with the "tt" monogram published on teamtailor-cdn.com, rasterized from SVG.

## License

MIT
