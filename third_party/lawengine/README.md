# LawEngine

Cursor plugin that connects agents to [LawEngine](https://www.lawengine.ai) through LawEngine's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

LawEngine Illinois helps you trace a law back to the bill, amendment and vote that shaped it. Ask how a legislator voted, compare versions of a bill, or open an Illinois statute, agency rule or court opinion. Follow links to the original records to check the answer.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **LawEngine**.
3. Click **Install**, then complete the LawEngine sign-in prompt.

Or run `/add-plugin lawengine` in chat.

## MCP

```json
{
  "mcpServers": {
    "lawengine": {
      "type": "http",
      "url": "https://mcp.lawengine.ai/illinois"
    }
  }
}
```

LawEngine uses OAuth with Client ID Metadata Document (CIMD) support, so there is no client ID or API key to configure. Each person signs in with their own LawEngine account.

## What agents can do

| Category | Tools |
| --- | --- |
| Bills & Legislation | `search_bills`, `recent_bills`, `count_illinois_bills`, `bill_timeline`, `measure_status`, `read_bill_text`, `enacted_acts_for_bill`, `act_pending_bills` |
| Public Acts & Statutes | `act_targets`, `read_act_text`, `read_act_layout`, `summarize_act_effective_dates`, `statute_versions`, `read_constitution`, `read_source_text` |
| Legislators, Committees & Votes | `list_legislators`, `list_committees`, `sponsor_activity`, `get_illinois_votes`, `chamber_calendar` |
| Search & Datasets | `semantic_search`, `query_illinois_data`, `describe_dataset`, `freshness_panel` |

## Docs

- Website: https://www.lawengine.ai
- Server URL: https://mcp.lawengine.ai/illinois

Logo is the LawEngine logo from the vendor's plugin submission.

## License

MIT
