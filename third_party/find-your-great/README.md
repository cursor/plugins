# Find Your Great

Cursor plugin that connects agents to [Find Your Great](https://findyourgreat.com) through Find Your Great's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find Your Great gives you private feedback and coaching, drawn from your actual work. It reads your meetings and messages each day, takes meeting notes with no bot joining the call, and tells you what's working and what's holding you back, each point linked to its source. This connector lets your assistant read that record: "I was told I don't push back enough. Does my work show that?", "What did I do last week?" It reads your activities, meetings, feedback and job search.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Find Your Great**.
3. Click **Install**, then complete the Find Your Great sign-in prompt.

Or run `/add-plugin find-your-great` in chat.

## MCP

```json
{
  "mcpServers": {
    "find-your-great": {
      "type": "http",
      "url": "https://findyourgreat.com/mcp/v1"
    }
  }
}
```

Find Your Great supports OAuth with PKCE and dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Find Your Great account. All tools are read-only.

## What agents can do

| Category | Tool | What it does |
| --- | --- | --- |
| Work activities | `list_activities` | List your recent work activities with platform, name, timestamp and phase, filtered by platform, date range or search |
| Work activities | `get_activity_detail` | Get one activity by ID, including evidence, rationale and metadata |
| Work activities | `list_activity_entities` | List the things your own activities touched in a date range (agent sessions, repositories, email threads, meetings, calendar events, files, documents, channels, people), most-linked first |
| Meetings | `list_meetings` | List your meetings: title, type, platform, date, duration and attendee count |
| Meetings | `get_meeting_detail` | Get one meeting's summary, decisions, action items, key topics and quality scores, with an optional transcript |
| Meetings | `search_meeting_transcript` | Search for exact text in one meeting's transcript and return matching utterances with speaker names and timestamps |
| Feedback and impact | `list_impact_feed` | List your impact feed items (communications about your work impact) with status, schedule and goal info |
| Feedback and impact | `get_impact_feed_detail` | Get the full content of one impact feed item: generated and edited content, goal and audience metadata, and delivery results |
| Job search | `get_job_search` | Read your own job search: target roles and companies, where applying stands, and the people you are talking to |

## Docs

- Website: https://findyourgreat.com
- Server URL: https://findyourgreat.com/mcp/v1

Logo is the Find Your Great logo from the vendor's plugin submission.

## License

MIT
