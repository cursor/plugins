# Tiro

Cursor plugin that connects agents to [Tiro](https://tiro.ooo) through Tiro's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare decisions across Korean, Japanese and English meetings in Tiro. Trace each change to its source, identify who owns the next step and draft a follow-up in the customer’s language.

## Install

In Cursor, open **Settings -> Plugins**, search for **Tiro**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin tiro
```

## MCP

```json
{
  "mcpServers": {
    "tiro": {
      "type": "http",
      "url": "https://mcp.tiro.ooo/mcp"
    }
  }
}
```

Tiro supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Tiro account.

## What agents can do

| Tool |
| --- |
| `add_folder_member` |
| `add_notes_to_folder` |
| `assign_note_speakers` |
| `attach_note_to_folder` |
| `auth_status` |
| `create_document_template` |
| `create_folder` |
| `create_note_document` |
| `create_note_summary` |
| `create_share_link` |
| `create_word_memory` |
| `delete_document_template` |
| `delete_folder` |
| `delete_note_document` |
| `delete_note_summary` |
| `delete_share_link` |
| `delete_word_memory` |
| `detach_note_from_folder` |
| `fetch` |
| `get_document_template` |
| `get_folder` |
| `get_me` |
| `get_note` |
| `get_note_document` |
| `get_note_document_section` |
| `get_note_folders` |
| `get_note_paragraphs` |
| `get_note_speaker_suggestion` |
| `get_note_summary` |
| `get_note_transcript` |
| `get_note_transcripts` |
| `get_paragraph_content` |
| `get_share_link` |
| `get_summary_template` |
| `get_wiki_graph` |
| `get_wiki_page` |
| `list_document_templates` |
| `list_note_documents` |
| `list_note_edit_histories` |
| `list_note_summaries` |
| `list_notes` |
| `list_summary_templates` |
| `list_wiki_mentions` |
| `list_word_memories` |
| `list_workspace_members` |
| `list_workspaces` |
| `move_folder` |
| `reorder_folders` |
| `reset_note_document_content` |
| `reset_paragraph` |
| `reset_paragraph_contents` |
| `restore_note_summary_content` |
| `restore_paragraph_content` |
| `search` |
| `search_notes` |
| `search_private_folders` |
| `search_product_guide` |
| `search_team_folders` |
| `search_tiro` |
| `search_wiki` |
| `search_wiki_mentions` |
| `undo_note_document_content` |
| `undo_note_speakers` |
| `undo_note_summary_content` |
| `undo_paragraph_content` |
| `update_document_template` |
| `update_folder` |
| `update_me` |
| `update_note` |
| `update_note_document_section_content` |
| `update_note_summary_content` |
| `update_paragraph_content` |
| `update_word_memory` |
| `update_workspace` |

## Docs

- Website: https://tiro.ooo
- MCP Server: https://mcp.tiro.ooo/mcp

Logo is the Tiro logo from the vendor's plugin submission.

## License

MIT
