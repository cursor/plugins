# Career Adapter

Cursor plugin that connects agents to [Career Adapter](https://www.careeradapter.ai/) through Career Adapter's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Use this when the user wants to adapt, tailor, customize, rewrite, polish, or optimize their resume for a specific job posting, or wants help applying to a role. Produces a downloadable, professionally-formatted PDF resume saved to the user's Career Adapter account, the content rewritten to match the posting's requirements. Optional career memory saves confirmed details, like corrections and answers to follow-up questions, to a career profile for future resumes.

## Install

Open Cursor Settings -> Plugins, search for **Career Adapter**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin career-adapter`.

## MCP

```json
{
  "mcpServers": {
    "career-adapter": {
      "type": "http",
      "url": "https://mcp.careeradapter.ai/mcp-grok-v1"
    }
  }
}
```

Career Adapter supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Career Adapter account.

## What agents can do

| Category | Tools |
| --- | --- |
| Resume adaptation and feedback | `adapt_resume`, `adapt_resume_run`, `get_resume_status`, `submit_feedback`, `prepare_resume_upload` |
| Resume questions | `start_resume_questions`, `get_resume_questions`, `save_resume_answers` |
| Resumes and themes | `list_recent_resumes`, `list_cached_resumes`, `list_themes` |
| Account and onboarding | `get_account_status`, `get_mcp_onboarding_status`, `record_onboarding_step`, `complete_mcp_onboarding` |

## Docs

- Website: https://www.careeradapter.ai/
- MCP server: https://mcp.careeradapter.ai/mcp-grok-v1

Logo is the Career Adapter logo from the vendor's plugin submission.

## License

MIT
