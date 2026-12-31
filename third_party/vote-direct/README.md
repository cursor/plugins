# vote.direct

Cursor plugin that connects agents to [vote.direct](https://vote.direct/agents/grok) through vote.direct's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Draft surveys, verified polls and private elections in Grok with vote.direct. If someone forwards the link, who gets a say? Anyone can answer an open survey. An email-verified vote still requires a code sent to a listed inbox. Check quorum and see how abstentions affect a close vote before you publish on vote.direct.

## Install

Open Cursor Settings -> Plugins, search for **vote.direct**, click **Install**, and sign in when prompted to work with drafts. Or run:

```
/add-plugin vote-direct
```

## MCP

```json
{
  "mcpServers": {
    "vote-direct": {
      "type": "http",
      "url": "https://vote.direct/api/mcp/grok"
    }
  }
}
```

Previews work without an account. Saving and reviewing drafts needs sign-in to a vote.direct account.

## What agents can do

| Tool | Description |
| --- | --- |
| `plan_decision` | Compare an open survey, a verified poll, and a member vote, including cost, quorum, and approval rules. |
| `preview_election` | Preview a poll with listed voters, motions, candidates, ratings, or written feedback. |
| `preview_survey` | Preview a free anonymous feedback survey. |
| `preview_election_ballot` | Rehearse a ranked, scored, cumulative, approval, or multi-seat election and see how votes are counted. |
| `estimate_election_cost` | Estimate the price of an email-verified election from the number of eligible voters. |
| `lookup_state_voting_rules` | Look up US state voting rules for homeowner and condominium associations, for general reference only. |
| `list_election_drafts` | List recent election drafts in the connected workspace. |
| `review_election_draft` | Review a saved election draft's ballot, dates, estimated fee, and anything blocking launch. |
| `save_election_draft` | Save a private vote, restricted survey, or election as a draft without publishing it. |
| `update_election_draft` | Change the title, schedule, quorum, or a question on a saved election draft. |
| `list_survey_drafts` | List recent unpublished survey drafts in the connected workspace. |
| `review_survey_draft` | Review the questions in a saved survey draft. |
| `save_survey_draft` | Save an anonymous feedback survey as a private draft. |
| `check_election_progress` | Check the status and overall turnout of an election. |
| `list_published_elections` | List recent scheduled, live, or closed votes in the connected workspace. |

## Docs

- Website: https://vote.direct/agents/grok
- MCP server: https://vote.direct/api/mcp/grok

Logo is the vote.direct logo provided by vote.direct.

## License

MIT
