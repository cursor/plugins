# testee.ai

Cursor plugin that connects agents to [testee.ai](https://testee.ai) through testee.ai's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

testee.ai is an AI interviewer for hiring teams. Connect your workspace to draft interviews from a job description, invite candidates, follow up on open invitations and read interview results with scores, must-haves and suggested questions for the next round. Scores are for people to review. The hiring decision stays with your team. Needs a testee.ai account; the 14-day trial needs no card.

## Install

Open Cursor Settings -> Plugins, search for **testee.ai**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin testee-ai
```

## MCP

```json
{
  "mcpServers": {
    "testee-ai": {
      "type": "http",
      "url": "https://api.testee.ai/mcp"
    }
  }
}
```

testee.ai requires OAuth sign-in with a testee.ai account.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_interviews` | List your published interviews. |
| `find_candidates` | Find candidates by name or email, or list the newest ones. |
| `get_candidate` | View a candidate and the status of their recent invitations. |
| `list_invitations` | List invitations by interview, candidate, or status. |
| `get_result` | View an interview's score, summary, suggested follow-up questions, and report link. |
| `compare_results` | View scores, must-haves, and team decisions side by side for one interview. |
| `create_interview` | Draft an interview from a job description or role title for you to review and publish. |
| `get_interview_draft` | Check whether an interview draft is ready and get the link to review it. |
| `add_candidate` | Add a candidate without contacting them. |
| `invite_candidate` | Email a candidate an invitation to a published interview. |
| `resend_invitation` | Email a candidate a new interview link, which replaces the old one. |
| `revoke_invitation` | Cancel an invitation that the candidate has not started. |

## Docs

- Website: https://testee.ai
- MCP server: https://api.testee.ai/mcp

Logo is the testee.ai logo provided by testee.ai.

## License

MIT
