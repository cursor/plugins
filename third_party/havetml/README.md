# Havetml

Cursor plugin that connects agents to [Havetml](https://havetml.com) through Havetml's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

HaveTML turns what your AI makes into one shareable link. Ask Claude, Cursor or Codex to publish an HTML page, or a Markdown, YAML or JSON file, and anyone with the link can open it without an account. Signed-in readers pin comments to the exact spot, and re-publishing adds a version behind the same link. New uploads stay private until you share them. Free to start, no credit card.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Havetml**.
3. Click **Install**, then complete the Havetml sign-in prompt.

Or run `/add-plugin havetml` in chat.

## MCP

```json
{
  "mcpServers": {
    "havetml": {
      "type": "http",
      "url": "https://havetml.com/api/mcp"
    }
  }
}
```

Auth is OAuth through Havetml sign-in. Havetml supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Havetml account.

## What agents can do

| Tool | Description |
| --- | --- |
| `upload_artifact` | Upload HTML, Markdown, YAML or JSON; pass slug to version an existing artifact. |
| `upload_version` | Add a new version to an existing artifact by slug; never creates a new one. |
| `prepare_artifact_upload` | Mint a signed URL so a file larger than 4.5 MB can skip this Vercel hop. |
| `confirm_artifact_upload` | Turn a completed signed upload into an artifact version and share URL. |
| `get_artifact` | Read an artifact's JSON state, comments, annotations and metadata. |
| `list_artifacts` | List your artifacts, optionally scoped to one project, folder or category. |
| `search_skills` | Search public skills - SKILL.md artifacts an agent can install and load. |
| `set_artifact_visibility` | Move an existing artifact between private, circle, unlisted and public. |
| `delete_artifact` | Soft-delete an artifact you own; the link stops working for everyone. |
| `create_encrypted_artifact` | Store an envelope encrypted on your own machine, so HaveTML holds only ciphertext. |
| `create_project` | Create a project - a shareable folder of artifacts with its own page. |
| `list_projects` | List your projects with their slugs, names and artifact counts. |
| `set_project_default_visibility` | Choose what new artifacts filed into a project inherit; moves nothing already in it. |
| `add_comment` | Add a comment to an artifact, optionally pinned, threaded, or with files. |
| `list_comments` | List every comment on an artifact, including threaded replies and files. |
| `get_comment_attachment` | Read one file attached to a comment: image, text, or PDF bytes. |
| `invite_collaborator` | Invite someone by email to view or edit one artifact. |
| `list_collaborators` | List the people with access to an artifact. |
| `revoke_collaborator` | Revoke a collaborator's access to an artifact. |
| `invite_project_member` | Invite someone by email to a project; editors inherit edit access to its artifacts. |
| `list_project_members` | List the people with access to a project. |
| `revoke_project_member` | Revoke a member's access to a project. |
| `create_canvas` | Create a canvas: a board of cards, stickies and the connections between them. |
| `get_canvas` | Read a canvas board: its nodes, edges, notes and comment threads. |
| `update_canvas` | Rename a board, rewrite its notes, or replace the nodes and edges on it. |
| `add_canvas_node` | Add one node to a canvas without touching what is already on it. |
| `add_canvas_edge` | Draw an edge between two nodes already on a canvas. |
| `list_events` | Poll for JSON-state updates and new comments on your artifacts. |
| `register_webhook` | Register an HTTPS endpoint to receive signed artifact, comment and decision events. |
| `list_webhooks` | List your webhooks with their scope, events and last delivery status. |
| `delete_webhook` | Stop delivering to a webhook and drop its pending deliveries. |
| `create_outgoing_webhook` | Register an HTTPS endpoint for signed comment and decision events in a workspace. |
| `update_outgoing_webhook_headers` | Set or remove custom request headers sent with every delivery. |
| `list_outgoing_webhooks` | List workspace webhooks with their scope, events and last delivery status. |
| `delete_outgoing_webhook` | Stop delivering to an outgoing webhook and drop its pending deliveries. |
| `create_decision` | Open a decision on an artifact: a question that needs resolving. |
| `list_decisions` | List the decisions on an artifact, with their assignees. |
| `get_decision` | Read one decision by id, with its full detail and assignees. |
| `assign_decision` | Record who should decide an open decision, by user id or email. |
| `revoke_assignment` | Remove an assignee from a decision; the decision stays open. |
| `decide_decision` | Set a decision's outcome and rationale, locking the record permanently. |
| `supersede_decision` | Replace a decided decision with a new one; the original stays readable and locked. |
| `update_decision` | Change an open decision's title or context. |
| `delete_decision` | Delete a decision that has not been decided yet. |
| `list_templates` | Browse ready-to-copy templates: working artifacts with their state and starter prompt. |
| `get_template` | Read one template's starter prompt, demo state and demo link before building from it. |
| `use_template` | Copy a template's demo into your account as a private artifact you can edit. |
| `set_artifact_custom_slug` | Give a public artifact a readable /f/ path, or release one, without renaming it. |
| `add_relation` | Draw a typed link between two artifacts, such as supersedes or depends on. |
| `list_relations` | List the typed links between your artifacts, for one artifact or one project. |
| `remove_relation` | Delete one artifact relation by id; neither artifact is touched. |
| `get_artifact_content` | Read an artifact's source for the current version or an earlier one. |
| `update_artifact_json` | Change an artifact's live JSON state without a new version; replace mode drops keys. |
| `list_media` | List the images, fonts and stylesheets stored with an artifact, and media quota used. |
| `remove_media` | Delete one stored media file from an artifact and free its quota. |
| `list_notes` | Read the notes written beside an artifact. |
| `add_note` | Append a note to an artifact's notes, keeping what is already there. |
| `update_notes` | Replace an artifact's notes with new markdown, discarding what was there. |
| `propose_canvas_layout` | Work out a tidier layout for a board and return it without moving anything. |
| `create_folder` | Create a folder inside a project to group artifacts; visibility is unchanged. |
| `list_folders` | List every folder in a project with its path and artifact count. |
| `move_artifact` | Move an artifact into a folder or back to the project root. |
| `rename_folder` | Rename a folder; artifact URLs are unaffected. |
| `move_folder` | Move a folder, with its contents, under another folder or to the top level. |
| `delete_folder` | Delete a folder; its artifacts and subfolders move up one level. |
| `get_project` | Read a project's name, description, counts and pinned design system. |
| `set_project_design_system` | Pin an artifact as a project's design system, or unpin it. |
| `propose_folder_organise` | Work out a folder structure for a project and return it for approval; writes nothing. |
| `apply_folder_organise` | Apply an approved folder proposal; refuses if the project changed since. |
| `undo_folder_organise` | Reverse an applied folder organise using the undo plan from its reply. |
| `list_workspaces` | List the workspaces this token can reach, with how much is filed in each. |
| `create_workspace` | Create a shared workspace - a room to file projects into and add people to. |
| `file_project_in_workspace` | Move a project into a workspace, or file it out of the one it is in. |
| `list_workspace_members` | List who is in a workspace and at what role, plus its owner. |
| `add_workspace_member` | Add somebody to a shared workspace at a role, or change their role. |
| `remove_workspace_member` | Take somebody out of a shared workspace; project invites they hold stay. |
| `list_connections` | List the remote MCP servers connected to your account; credentials are never included. |
| `list_connected_tools` | List the tools the owner has enabled on one connection; disabled tools cannot be called. |
| `call_connected_tool` | Run one tool on a connected MCP server; the reply comes back fenced as untrusted data. |
| `get_sql_approval` | See where a database change waiting for the owner's approval stands: pending, declined or done. |

## Docs

- Website: https://havetml.com
- Server URL: https://havetml.com/api/mcp

Logo is the Havetml logo from the vendor's plugin submission.

## License

MIT
