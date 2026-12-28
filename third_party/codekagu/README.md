# CodeKagu

Cursor plugin that connects agents to [CodeKagu](https://codekagu.com) through CodeKagu's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

CodeKagu is an AI code reviewer. This connector lets developers look up saved GitHub pull request reviews, see which commit was reviewed, and understand findings alongside PR discussions, repository documentation, and team rules. Users sign in to CodeKagu and choose which repositories to share.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **CodeKagu** and click Install.
3. Complete the CodeKagu sign-in prompt.

Or run `/add-plugin codekagu`.

## MCP

```json
{
  "mcpServers": {
    "codekagu": {
      "type": "http",
      "url": "https://app.codekagu.com/api/mcp"
    }
  }
}
```

CodeKagu uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own CodeKagu account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Code reviews | List and read saved CodeKagu reviews of pull requests, start a code review, and review a branch | `list_code_reviews`, `get_code_review`, `trigger_code_review`, `review_branch` |
| Pull and merge requests | List pull requests and merge requests, read a merge request and its comments, and search CodeKagu review comments | `list_pull_requests`, `list_merge_requests`, `get_merge_request`, `list_merge_request_comments`, `search_codekagu_comments` |
| Findings and analytics | Search review findings, list analytics findings and their filter options | `search_findings`, `list_analytics_findings`, `list_analytics_filter_options` |
| Repositories | List the repositories shared with CodeKagu | `list_repositories` |
| Custom context and team rules | List, read, search, create, update and delete custom context | `list_custom_context`, `get_custom_context`, `search_custom_context`, `create_custom_context`, `update_custom_context`, `delete_custom_context` |
| Knowledge bases | List knowledge bases and their documents, read and search documents, and edit knowledge base notes | `list_knowledge_bases`, `list_knowledge_base_documents`, `get_knowledge_base_document`, `search_knowledge_base`, `edit_knowledge_base_note` |
| Review settings and agent setup | Read and update review settings, and preview and apply agent setup | `get_review_settings`, `update_review_setting`, `preview_agent_setup`, `apply_agent_setup` |
| Account | Read the signed-in user's profile | `get_me` |

## Docs

- Website: https://codekagu.com
- Server URL: https://app.codekagu.com/api/mcp

Logo is the CodeKagu logo from the vendor's plugin submission.

## License

MIT
