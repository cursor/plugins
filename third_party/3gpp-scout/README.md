# 3GPP Scout

Cursor plugin that connects agents to [3GPP Scout](https://3gppscout.com/mcp/?src=cursor-marketplace) through 3GPP Scout's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search 3GPP specifications, TDocs and meeting decisions, with spec number, version and clause on every excerpt. Follow a spec or topic and read its updates.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **3GPP Scout**.
3. Click **Install**, then complete the 3GPP Scout sign-in prompt.

Or run `/add-plugin 3gpp-scout` in chat.

## MCP

```json
{
  "mcpServers": {
    "3gpp-scout": {
      "type": "http",
      "url": "https://api.3gppscout.com/mcp/"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE through 3GPP Scout sign-in at `api.3gppscout.com`. 3GPP Scout supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Scout account.

## What agents can do

| Category | Tools |
| --- | --- |
| Specifications | `search_specs`, `read_clause`, `clause_history`, `get_procedure`, `lookup_reference`, `find_conformance_tests` |
| Messages and formulas | `explore_structure`, `explore_formula` |
| Meetings and TDocs | `search_meeting_documents`, `get_tdoc`, `find_meetings`, `get_meeting_decisions`, `company_positions`, `find_simulation_results` |
| Signaling and core tests | `check_signaling_trace`, `run_core_test` |
| Trends | `find_trends`, `get_trend` |
| Followed topics | `find_topics_to_follow`, `follow_topic`, `list_followed_topics`, `get_followed_topic_updates`, `update_followed_topic`, `unfollow_topic` |

## Skill

The `3gpp-scout` skill tells the agent when to use these tools and in what order: find the defining clause, read it, check later releases, then cite spec number, version and clause. It is plain instructions with no scripts.

## Docs

- Website: https://3gppscout.com/mcp/?src=cursor-marketplace
- Server URL: https://api.3gppscout.com/mcp/

Logo is the 3GPP Scout logo from the vendor's plugin submission.

## License

MIT
