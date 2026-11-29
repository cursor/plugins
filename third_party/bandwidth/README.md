# Bandwidth

Cursor plugin that connects agents to [Bandwidth Agent Builder](https://agents.labs.bandwidth.com), Bandwidth Labs' platform for building AI voice agents, through its official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Browse the agents, phone numbers, reusable tools, knowledge-base documents, recordings, and call history in the signed-in workspace; pull call outcomes into reports; search the Agent Builder documentation and voice-prompting guidance; and create, edit, and validate prompt-based or workflow agents as drafts.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Bandwidth**.
3. Click **Install**, then complete the Bandwidth Labs sign-in prompt and approve the connection.

Or run `/add-plugin bandwidth` in chat.

## MCP

```json
{
  "mcpServers": {
    "bandwidth": {
      "type": "http",
      "url": "https://agents.labs.bandwidth.com/api/v1/mcp/"
    }
  }
}
```

Keep the trailing `/` in the URL: it is the OAuth resource identifier the server advertises, and Bandwidth asks clients to use the exact URL.

Auth is OAuth 2.1 with PKCE (S256) through Labs sign-in at `auth.labs.bandwidth.com`, with the `voai` scope. Labs Auth identifies clients with Client ID Metadata Documents instead of dynamic client registration, so there is no client ID, secret, or API key to configure. When you connect, the Labs sign-in and consent page opens in your browser. Tool calls run as you, with your role in your account's selected workspace. Labs API keys and REST tokens do not work with this server.

## Before you connect

- You need a Bandwidth Agent Builder account and membership in a workspace. Sign in to [Agent Builder](https://agents.labs.bandwidth.com/workflow) once to initialize your account and pick the workspace you want to use.
- Reading workspace resources needs the Viewer role or higher. Creating and editing agents needs Editor, Admin, or Owner. Assigning phone numbers and some tool-credential options need Admin or Owner.
- Workspace selection is shared across your account. Switching workspaces through MCP also changes the selection for Agent Builder and every other MCP client signed in as you.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Workspaces | `list_workspaces`, `get_current_workspace` | `switch_workspace` |
| Agents | `list_agents` (alias `list_workflows`), `get_workflow`, `validate_workflow` | `create_single_prompt_agent`, `create_workflow`, `create_workflow_from_template`, `update_single_prompt_agent`, `save_workflow` |
| Calls & reports | `list_agent_calls`, `get_call_outcome` | — |
| Phone numbers | `list_phone_numbers` | `assign_phone_number_to_agent` |
| Workflow building blocks | `list_node_types`, `get_node_type`, `list_workflow_templates` | — |
| Tools, documents, recordings, credentials | `list_tools`, `list_documents`, `list_recordings`, `list_credentials` | `create_tool` |
| Docs & prompting | `search_docs`, `read_doc`, `list_docs`, `get_voice_prompting_guide` | — |

Bandwidth documents 28 tool names at the time of writing. The hosted server is the source of truth for tool names and schemas; see the [MCP tool reference](https://docs.agents.labs.bandwidth.com/mcp/tools/index) for the current list. Call `get_current_workspace` and then `list_agents` as a read-only smoke test after connecting.

## Notes

- Create and edit tools save agents as drafts. Nothing in this server publishes or activates an agent, places a call, or buys or registers a phone number.
- `assign_phone_number_to_agent` can change live inbound call routing and provider webhooks. Replacing another agent's number requires `confirm_reassignment` and the current assignment; review the proposed change before approving it.
- `switch_workspace` changes your account-wide selection, so avoid working in two workspaces at once under the same account.
- Call-history tools return stored outcomes, dispositions, and extracted variables. They do not fetch transcripts or recordings, and extracted values are redacted the same way as in Agent Builder's Conversations view. Follow `next_page` until it is `null` for a complete report.
- `validate_workflow` and the create and save tools can resolve configured endpoint hostnames through DNS; `create_tool` can contact a remote MCP server to discover its tool catalog.
- `list_credentials` returns names and types only; secret values are never returned.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- MCP overview: https://docs.agents.labs.bandwidth.com/integrations/mcp
- MCP quickstart: https://docs.agents.labs.bandwidth.com/mcp/quickstart
- MCP authentication: https://docs.agents.labs.bandwidth.com/mcp/authentication
- MCP tool reference: https://docs.agents.labs.bandwidth.com/mcp/tools/index
- Roles and permissions: https://docs.agents.labs.bandwidth.com/core-concepts/roles-and-permissions
- Server URL: https://agents.labs.bandwidth.com/api/v1/mcp/

Logo is Bandwidth's official mark, the favicon published on bandwidth.com.

## License

MIT
