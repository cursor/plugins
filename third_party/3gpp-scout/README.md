# 3GPP Scout

Cursor plugin that connects agents to [3GPP Scout](https://3gppscout.com/mcp/?src=cursor-marketplace) through 3GPP Scout's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Answer 5G, LTE and RAN questions from the 3GPP specs, with spec number, version and clause. For telecom and wireless engineers: search specifications, TDocs and meeting decisions, look up timers and cause codes, and follow a topic for updates.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **3GPP Scout**.
3. Click **Install**, then complete the 3GPP Scout sign-in prompt.

Or run `/add-plugin 3gpp-scout` in chat.

## Try asking

1. What is the default value of T3512, and what happens when it expires?
2. What did RAN1 agree on 6G channel coding at its last meeting?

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

## Skills

The `3gpp-scout` skill tells the agent when to use these tools and in what order: find the defining clause, read it, check later releases, then cite spec number, version and clause.

Six more skills cover specific jobs:

| Skill | What it does |
| --- | --- |
| `check-signaling-trace` | Checks a decoded signaling trace and quotes the clause behind each error |
| `explain-failure` | Explains a cause, result code or timer and what to check first |
| `compare-releases` | Compares a procedure in two releases |
| `brief-meeting-topic` | Briefs one topic at a meeting. Starts with a first pass of at most 20 requests, then asks before going deeper |
| `map-requirements` | Maps a list of requirements to clauses |
| `match-simulation-setup` | Compares a simulation setup with the agreed assumptions |

All of them are plain instructions with no scripts.

## Docs

- Website: https://3gppscout.com/mcp/?src=cursor-marketplace
- Server URL: https://api.3gppscout.com/mcp/

Logo is the 3GPP Scout logo from the vendor's plugin submission.

## License

MIT
