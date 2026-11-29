# Enhancv

Cursor plugin that connects agents to [Enhancv](https://enhancv.com), the resume builder, through Enhancv's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read and edit the signed-in user's resumes and cover letters (fields, bullet lists, entries, sections, template, font, and spacing), create, duplicate, or import resumes, render them as PDFs, write cover letters, search Enhancv's job feed, and save and update jobs in the Enhancv job tracker. If the resume is open in the Enhancv editor, each change appears live and can be kept or undone there.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Enhancv**.
3. Click **Install**, then complete the Enhancv sign-in prompt and allow the connection.

Or run `/add-plugin enhancv` in chat.

## MCP

```json
{
  "mcpServers": {
    "enhancv": {
      "type": "http",
      "url": "https://api.enhancv.com/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Enhancv's authorization server at `api.enhancv.com`. Cursor registers itself and prompts for Enhancv sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the `resumes:read` and `resumes:write` scopes. Each user signs in with their own Enhancv account, and the connection only reaches that user's resumes, cover letters, and saved jobs.

## Before you connect

You need an Enhancv account. What the agent can do depends on the plan:

- **Free plan:** read resumes, cover letters, and saved jobs, and search jobs.
- **Paid plans:** also edit, create, duplicate, import, and download resumes, write cover letters, and save and update jobs in the job tracker. On the free plan the write tools return an "Upgrade required" error.

## What agents can do

| Area | Read (`resumes:read`) | Write (`resumes:write`) |
| --- | --- | --- |
| Resumes | `list_resumes`, `get_resume`, `download_resume` | `create_resume`, `duplicate_resume`, `import_resume` |
| Resume content | — | `edit_field`, `edit_multiple_fields`, `edit_list`, `add_item`, `remove_item`, `move_item` |
| Resume sections | — | `add_section`, `delete_section`, `move_section` |
| Cover letters | `list_cover_letters`, `get_resume` | `create_cover_letter` |
| Jobs | `search_jobs`, `list_saved_jobs`, `get_saved_job` | `save_job`, `update_saved_job` |

Enhancv documents 22 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see the [enhancv/mcp-server](https://github.com/enhancv/mcp-server) README for the current list. Call `list_resumes` as a read-only smoke test after connecting.

## Notes

- Start with `get_resume`: it returns the item IDs and field paths that the edit tools take.
- Every edit takes the resume's current `base_version`. If the resume changed in the meantime, the tool does not overwrite it and returns the latest version so the agent can re-read and retry.
- Edits are saved to the Enhancv account immediately. When the resume is open in the Enhancv desktop editor, the changes are highlighted and can be kept or undone from the bar under the resume.
- `duplicate_resume` before tailoring a resume to a job keeps the original intact.
- The server cannot delete resumes, cover letters, or saved jobs, and it has no access to account settings or billing.
- Rate limits are 60 calls per minute and 1,000 per hour per user.
- Revoke access by disconnecting the plugin in Cursor, or in Enhancv under **Account → AI connections**.

## Docs

- Connect Enhancv to AI apps via MCP: https://help.enhancv.com/en/articles/18458503-connect-enhancv-to-claude-chatgpt-and-other-ai-apps-via-mcp
- Server documentation and tool list: https://github.com/enhancv/mcp-server
- Privacy policy (AI connections): https://enhancv.com/privacy/#ai-connections
- Server URL: https://api.enhancv.com/mcp

Logo is Enhancv's official app icon, published on app.enhancv.com.

## License

MIT
