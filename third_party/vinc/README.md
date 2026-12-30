# Vincs

Cursor plugin that connects agents to [Vincs](https://vincs.io) through Vincs' hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

An ontology for individuals, small teams, and departments where AI agents join a work layer and a data layer at one boundary.

The work layer is where people and agents think, decide, and record: concepts, decisions, records, and episodes, each dated and sourced. The data layer describes the outside world (customers, products, papers, places) as typed entities. The two layers live in one graph and meet at a single boundary, so an agent can read why a decision was made and what it was about in the same query.

## Install

Open **Cursor Settings -> Plugins**, search for **Vincs**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin vinc` in chat.

## MCP

```json
{
  "mcpServers": {
    "vinc": {
      "type": "http",
      "url": "https://mcp.vincs.io/mcp"
    }
  }
}
```

Vincs supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

### Search and Recall

| Tool | Description |
| --- | --- |
| `fetch` | Fetch a record or entity by reference |
| `search` | Search across the Vincs graph |
| `vinc_search` | Search nodes and documents in the Vincs graph |
| `vinc_recall` | Recall relevant context from the graph |
| `vinc_brief` | Generate a concise brief from graph context |
| `vinc_node` | Get details for a specific graph node |
| `vinc_neighbors` | List neighboring nodes connected to a node |
| `vinc_path` | Find paths between nodes in the graph |
| `vinc_graph` | Inspect the graph structure |
| `vinc_edges` | List edges in the graph |
| `vinc_domains` | List domains in the graph |
| `vinc_topic_nodes` | List nodes for a topic |
| `vinc_events` | List recorded events and episodes |
| `vinc_conventions` | Read graph conventions |
| `vinc_policy` | Read policy definitions |
| `vinc_procedure` | Read procedure definitions |
| `vinc_whoami` | Return current authenticated user and workspace |

### Decisions, Runs, and Diagnostics

| Tool | Description |
| --- | --- |
| `vinc_decide` | Record or query a decision |
| `vinc_decide_paths` | Explore decision paths |
| `vinc_diagnose` | Run graph diagnostics |
| `vinc_eval_cards` | Retrieve evaluation cards |
| `vinc_operation_status` | Check status of an async operation |
| `vinc_runs` | List graph runs |
| `vinc_run_start` | Start a new run |
| `vinc_run_submit` | Submit results for a run |

### Documents, Ingestion, and Graph Maintenance

| Tool | Description |
| --- | --- |
| `vinc_doc_list` | List documents |
| `vinc_doc_get` | Get a document |
| `vinc_doc_put` | Create or update a document |
| `vinc_doc_delete` | Delete a document |
| `vinc_doc_extract_preview` | Preview entity extraction from a document |
| `vinc_doc_extract_apply` | Apply entity extraction from a document |
| `vinc_ingest` | Ingest content into the graph |
| `vinc_ingest_rows` | Ingest structured rows into the graph |
| `vinc_suggest_ties` | Suggest links between graph nodes |
| `vinc_merge_candidates` | List candidate duplicate nodes to merge |
| `vinc_merge_nodes` | Merge duplicate nodes |
| `vinc_merge_reject` | Reject a merge candidate |
| `vinc_merge_rejections` | List rejected merge candidates |
| `vinc_delete` | Delete a node |
| `vinc_delete_edge` | Delete an edge |

### Roles, Tokens, and Community Agents

| Tool | Description |
| --- | --- |
| `vinc_role` | Read role details |
| `vinc_role_check` | Check role constraints |
| `vinc_role_export` | Export a role definition |
| `vinc_tokens_export` | Export tokens |
| `vinc_tokens_import` | Import tokens |
| `vinc_community_agent_list` | List community agents |
| `vinc_community_agent_detail` | Get community agent details |
| `vinc_community_agent_export` | Export a community agent |
| `vinc_community_preview_agent_import` | Preview importing a community agent |
| `vinc_community_import_agent` | Import a community agent |
| `vinc_community_import_agent_replacing_role` | Import a community agent replacing a role |
| `vinc_community_get_agent_import_result` | Get result of a community agent import |

## Docs

- Website: https://vincs.io
- MCP server: `https://mcp.vincs.io/mcp`

Logo is the Vincs logo from the vendor's plugin submission.

## License

MIT
