# Enterpret

Cursor plugin that connects agents to [Enterpret](https://www.enterpret.com) through Enterpret's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Enterpret helps teams understand what customers are saying across support tickets, sales calls, app reviews, surveys, Slack, and more. Ask natural-language questions to find complaint trends, feature requests, segment-specific patterns, and direct customer quotes. Results are grounded in your customer context graph and include links back to source records.

## Install

In Cursor, open **Settings -> Plugins**, search for **Enterpret**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin enterpret
```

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

Enterpret supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own Enterpret account.

## What agents can do

### Organization and Profile

| Tool | Description |
| --- | --- |
| `get_organization_details` | Fetch organization metadata including name, slug, and dashboard URL |
| `get_profile` | Return the authenticated user profile and opaque identifier |

### Schema and Discovery

| Tool | Description |
| --- | --- |
| `get_graph_schema` | Retrieve the Knowledge Graph schema structure (entity names, relationships, and static properties) |
| `search_graph_fields` | Resolve source-specific and customer-specific metadata field names for Cypher queries |
| `search_graph_values` | Search indexed Context Graph field and value suggestions for entities, sources, taxonomy, and filters |
| `resolve_taxonomy_scope` | Resolve the subject of a counting or breakdown question to exact taxonomy nodes to filter on |
| `get_query_examples` | Get sample Cypher queries matching your intent in the Enterpret compiler dialect |

### Querying and Quotes

| Tool | Description |
| --- | --- |
| `run_graph_query` | Execute a read-only Cypher query against Enterpret's Knowledge Graph |
| `find_user_quote` | Extract validated verbatim quotes with speaker attribution and source links from Enterpret records |

## Docs

- Website: https://www.enterpret.com
- MCP Server URL: https://wisdom-api.enterpret.com/server/mcp

Logo is the Enterpret logo from the vendor's plugin submission.

## License

MIT
