# FitBest

Cursor plugin that connects agents to [FitBest](https://fitbest.app/ai) through FitBest's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

FitBest is a calorie and macro tracker built around photo logging. Ask about what you ate today, your week, protein, steps, workouts, weigh-ins, and when you'll reach your goal weight at your current pace. If you allow it, it can also log a meal from a description (FitBest estimates calories and macros), a workout or a weigh-in; it never edits or deletes anything. You choose on FitBest's page whether it may only read or also log, and can disconnect any time in FitBest's Profile. Answers come from what you logged: estimates, not medical advice.

## Install

In Cursor, open **Settings -> Plugins**, search for **FitBest**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin fitbest`.

## MCP

```json
{
  "mcpServers": {
    "fitbest": {
      "type": "http",
      "url": "https://api.fitbest.app/mcp"
    }
  }
}
```

FitBest uses OAuth 2.0 with dynamic client registration and PKCE (S256), so there is no client ID or API key to configure. Each person signs in with their own FitBest account and chooses read-only or read-and-log access.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Profile and targets | Read your FitBest profile and daily targets for calories, protein, carbs, and fat |
| Daily and multi-day summaries | Inspect meals, foods, calories, macros, workouts, steps, and calories burned for any day or up to 90 days with averages and totals |
| Goals and weigh-ins | Check goal weight projection at your current pace, streak, time since your last meal, and weigh-in history |
| Meal and workout history | Search past meals by name and review workouts over a time period |
| Optional logging | If you grant logging permission on FitBest's consent page, log a meal from a description, a workout, or a weigh-in (never edits or deletes existing entries) |

## Docs

- Website: https://fitbest.app/ai
- MCP server URL: https://api.fitbest.app/mcp

Logo is the FitBest logo from the vendor's plugin submission.

## License

MIT
