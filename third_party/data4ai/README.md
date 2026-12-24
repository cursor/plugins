# data4ai

Cursor plugin that connects agents to [data4ai](https://data4ai.xyz) through data4ai's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up professional esports data: finished matches with scores, scheduled matches with estimated win probabilities, teams ranked by Elo with recent form and achievements, and tournaments by status, tier and prize pool. Covers Counter-Strike 2, League of Legends, Valorant.

## Install

In Cursor, open **Settings -> Plugins**, search for **data4ai**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin data4ai
```

## MCP

```json
{
  "mcpServers": {
    "data4ai": {
      "type": "http",
      "url": "https://data4ai.xyz/mcp"
    }
  }
}
```

data4ai supports OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own data4ai account.

## What agents can do

| Tool |
| --- |
| `get_esports_team` |
| `get_upcoming_esports_matches` |
| `list_esports_games` |
| `search_esports_results` |
| `search_esports_teams` |
| `search_esports_tournaments` |

## Docs

- Website: https://data4ai.xyz
- MCP Server: https://data4ai.xyz/mcp

Logo is the data4ai logo from the vendor's plugin submission.

## License

MIT
