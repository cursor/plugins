# JobFlurry

Cursor plugin that connects agents to [JobFlurry](https://jobflurry.com) through JobFlurry's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find companies hiring for full-time, part-time, and contract roles in the US and UK. Search by job title, skill, company, or location, and narrow results by salary or work arrangement. Try "remote software jobs in New York" or "hybrid marketing roles in London." Explore job details and benefits, then save your search to find new openings. Sign in with your JobFlurry account to get started.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **JobFlurry**.
3. Click **Install**, then complete the JobFlurry sign-in prompt.

Or run `/add-plugin jobflurry` in chat.

## MCP

```json
{
  "mcpServers": {
    "jobflurry": {
      "type": "http",
      "url": "https://mcp.jobflurry.com"
    }
  }
}
```

JobFlurry supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own JobFlurry account.

## What agents can do

| Category | Tools |
| --- | --- |
| Job Search & Details | `search_jobs`, `job_details`, `run_saved_search` |
| Saved Searches & Preferences | `save_search`, `edit_saved_search`, `rate_job` |

## Docs

- Website: https://jobflurry.com
- Server URL: https://mcp.jobflurry.com

Logo is the JobFlurry logo from the vendor's plugin submission.

## License

MIT
