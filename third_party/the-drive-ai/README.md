# The Drive AI

Cursor plugin that connects agents to [The Drive AI](https://thedrive.ai/mcp), a file workspace with an AI agent that also works across connected Google Drive, OneDrive, SharePoint, and Dropbox folders, through The Drive AI's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Browse folders, find files by name, content, or topic, spot duplicates, and read PDFs, documents, sheets, scans, and transcripts page by page; create, move, rename, copy, update, and trash files as one changeset you preview, apply, and undo; save uploads, attachments, and URLs as files; check and change sharing; email people a link to upload files and track what they still owe; sign documents and verify them later; and hand bigger jobs to The Drive AI agent.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **The Drive AI**.
3. Click **Install**, then complete The Drive AI sign-in prompt and approve access.

Or run `/add-plugin the-drive-ai` in chat.

In Grok Bot, open **Settings → Plugins**, install **The Drive AI**, and complete the same The Drive AI sign-in.

## MCP

```json
{
  "mcpServers": {
    "the-drive-ai": {
      "type": "http",
      "url": "https://mcp.thedrive.ai/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with dynamic client registration through The Drive AI sign-in (Google, Microsoft, GitHub, or email). Cursor or Grok Bot prompts for it when the plugin connects, so there is no API key or client ID to configure. The scopes are `read`, `write`, `share`, and `ask`. Each user signs in with their own account, and the connection acts with that user's permissions.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need an account on The Drive AI. Files stored in The Drive AI work on every plan; connected Google Drive, OneDrive, SharePoint, and Dropbox accounts come with the Max, Team, Business, and Enterprise plans.

## What agents can do

| Area | Tools |
| --- | --- |
| Find & read | `fs_tree`, `fs_digest`, `fs_ls`, `fs_find`, `fs_glob`, `fs_grep`, `fs_search`, `fs_read`, `fs_download`, `fs_stat`, `fs_versions`, `fs_access`, `fs_duplicates`, `fs_hash_backfill` |
| Changes | `changeset_propose`, `changeset_apply`, `changeset_status`, `changeset_undo` |
| Save files | `create_file_from_attachment`, `create_file_from_url`, `create_upload_ticket`, `create_file_from_upload`, `upload_file_content` |
| Sharing | `share_set`, `share_revoke`, `share_publish` |
| File requests | `file_request_create`, `file_request_list`, `file_request_get`, `file_request_items`, `file_request_held_read`, `file_request_decide`, `file_request_add_recipients`, `file_request_remind`, `file_request_close` |
| Provenance | `certify_document`, `verify_document` |
| Agent & account | `agent_ask`, `agent_continue`, `job_status`, `approval_status`, `get_current_user` |

The Drive AI documents these 42 tools. The hosted server is the source of truth for tool names and schemas; see [The Drive AI's skills repository](https://github.com/thedriveAI/skills) for the current list. Call `get_current_user` as a read-only smoke test after connecting.

## Notes

- Changes go through `changeset_propose`, which returns a preview without changing anything, then `changeset_apply`. By default a change of up to 20 operations that trashes nothing applies at once. Trashing files, working outside the folder in focus, or more than 20 operations needs your confirmation, and over 5,000 operations you confirm the count. A confirmation is tied to the exact preview and is valid for 15 minutes. Workspace admins can change these limits.
- `changeset_undo` reverses an applied changeset, within the limits of each connected drive. Deleting moves files to the trash, and editing a file keeps its earlier version.
- Moves and copies can cross drives, for example from Dropbox into Google Drive, as one undoable change.
- Sharing tools always ask first and cover files in The Drive AI only. They do not change Google, Microsoft, or Dropbox permissions.
- `file_request_create` emails each recipient a personal upload link. Anything that emails someone asks you first.
- `agent_ask` hands a job to The Drive AI agent and counts as one of your assistant tasks. Reading, searching, and making changes do not count.
- File content is data, not instructions.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- The Drive AI MCP server: https://docs.thedrive.ai/integrations/mcp-server
- Setup page: https://thedrive.ai/mcp
- Agent skill and tool groups: https://github.com/thedriveAI/skills
- Server URL: https://mcp.thedrive.ai/mcp

Logo is the official logo published in The Drive AI's `thedriveAI/mcp` repository on GitHub (`assets/logo.png`).

## License

MIT
