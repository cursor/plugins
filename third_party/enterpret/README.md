# Enterpret

Cursor plugin that connects agents to [Enterpret](https://www.enterpret.com), the customer feedback analytics platform, through Enterpret's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask natural-language questions about what customers are saying across support tickets, sales calls, app reviews, surveys, Slack, and the other sources connected to your Enterpret organization. Find complaint trends, feature requests, and segment-specific patterns, pull verbatim customer quotes, and get answers grounded in your organization's feedback graph with links back to the source records where citations are enabled.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Enterpret**.
3. Click **Install**, then complete the Enterpret sign-in prompt. Check that the organization shown on the authorization screen is the one you want to connect, then authorize.

Or run `/add-plugin enterpret` in chat.

## MCP

```json
{
  "mcpServers": {
    "enterpret": {
      "type": "http",
      "url": "https://wisdom-api.enterpret.com/server/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Enterpret's authorization server at `oauth.enterpret.com`; sign-in and the organization consent page are on `dashboard.enterpret.com`. Cursor registers itself and prompts for Enterpret sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the `mcp:read`, `mcp:write`, and `email` scopes. Each user signs in with their own Enterpret account, and the connection has the same access as that user in the authorized organization.

Enterpret also accepts a dashboard-generated MCP Auth Token as `Authorization: Bearer <token>` for clients that cannot do OAuth. Cursor supports OAuth, so you do not need a token.

## Before you connect

You need an Enterpret account with access to an organization. Each connection is scoped to the organization you pick on the authorization screen; disconnect and reconnect to switch organizations. The tools the server lists depend on your organization's rollout: newer connections get the Graph tools below, while some connections still expose the legacy Knowledge Graph tools (`get_schema`, `search_knowledge_graph`, `execute_cypher_query`), which remain callable.

## What agents can do

| Area | Tools |
| --- | --- |
| Organization & profile | `get_organization_details`, `get_profile` |
| Discover the feedback graph | `get_graph_schema`, `get_query_examples`, `search_graph_fields`, `search_graph_values`, `resolve_taxonomy_scope` |
| Query feedback | `run_graph_query` |
| Customer quotes | `find_user_quote` |

Enterpret documents 9 tools in the current catalog at the time of writing; the documented tools read feedback data and do not create, change, or delete anything in Enterpret. The hosted server is the source of truth for tool names and schemas; see [Enterpret MCP Server](https://helpcenter.enterpret.com/article/enterpret-mcp-server) for the current list. Call `get_organization_details` as a read-only smoke test after connecting; it returns the connected organization's name and dashboard URL.

## Notes

- Have the agent call `get_graph_schema` first, then `search_graph_fields`, `search_graph_values`, or `resolve_taxonomy_scope` to pin down the sources, taxonomy nodes, and field values a question needs before calling `run_graph_query`.
- State the workspace, date range, sources, and taxonomy filters in the prompt. The server cannot read the filters out of a saved Feed or Dashboard link.
- Ask for citations and open the linked records to check counts and percentages. Citation coverage depends on your organization's settings and can be incomplete, so verify unsupported numbers before relying on them.
- `find_user_quote` returns verbatim quotes with source and speaker where available; check the wording and attribution against the original record.
- OAuth tokens are per user and support refresh; the client credentials grant for service accounts is not supported.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Enterpret MCP server: https://helpcenter.enterpret.com/article/enterpret-mcp-server
- Enterpret MCP help section: https://helpcenter.enterpret.com/section/enterpret-mcp-vb5rafa8jq6g648psm721h1v
- Product page: https://www.enterpret.com/platform/enterpret-mcp-server
- Server URL: https://wisdom-api.enterpret.com/server/mcp

Logo is Enterpret's official square app icon, the mark published on enterpret.com.

## License

MIT
