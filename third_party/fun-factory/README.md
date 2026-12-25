# Fun Factory

Cursor plugin that connects agents to [Fun Factory](https://funfactorykids.com/agents) through Fun Factory's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Fun Factory helps parents and caregivers find hands-on activities, crafts, and games for kids ages 0-12, matched to their ages, your available time, your mess tolerance, and where you are. Every idea includes age, time, mess, setting, supplies, safety notes, and a link to open the steps in the Fun Factory iPhone app. No login is required to browse ideas.

## Install

In Cursor, open **Settings -> Plugins**, search for **Fun Factory**, and click **Install**.

Or install via command:

```
/add-plugin fun-factory
```

## MCP

```json
{
  "mcpServers": {
    "fun-factory": {
      "type": "http",
      "url": "https://funfactorykids.com/mcp"
    }
  }
}
```

Fun Factory is a public read-only MCP server with no authentication required, so there is no account or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `find_activities` | Search for age-matched, safety-checked hands-on activities, crafts, or games for kids ages 0-12. Returns 3 by default and up to 10 with a limit. |
| `get_activity` | Get the public activity card for one activity: photo, age range, time, mess, setting, supplies, full safety notes, and Fun Factory app link. |
| `list_categories` | List the activity categories, starting ages, places, moments, settings, and mess levels in the catalog, with how many activities match each. |
| `plan_outing` | Build one ready pack of 3-5 varied, age-safe activities for a single situation, such as travel, waiting, or a rainy afternoon. |

## Docs

- Website: https://funfactorykids.com/agents
- MCP Server URL: https://funfactorykids.com/mcp

Logo is the Fun Factory logo from the vendor's plugin submission.

## License

MIT
