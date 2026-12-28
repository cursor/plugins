# Sensya

Cursor plugin that connects agents to [Sensya](https://sensya.app) through Sensya's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Sensya builds complete workouts right in the chat. Give it your time, equipment, level and goal: you get ordered blocks, sets, reps, rest, and every exercise shown in motion. It also finds or swaps exercises and explains technique. 250+ exercises, in English, French, Italian, Spanish and German. Free, no account needed.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Sensya**.
3. Click **Install**.

Or run `/add-plugin sensya` in chat.

## MCP

```json
{
  "mcpServers": {
    "sensya": {
      "type": "http",
      "url": "https://sensya.app/api/mcp/public"
    }
  }
}
```

Sensya is a public read-only MCP server with no sign-in or API key required. It also supports OAuth with dynamic client registration.

## What agents can do

| Tool | Description |
| --- | --- |
| `build_workout` | Builds one ready-to-do session from the Sensya library for a focus, a duration, a level and the equipment at hand. |
| `search_exercises` | Finds exercises in the Sensya library by words, body part, level and available equipment. Returns up to 15 short entries with an id for get_exercise. |
| `get_exercise` | Returns one exercise with setup, step-by-step execution, breathing, cues, common mistakes, recommended sets and reps, easier and harder options and precautions. |

## Docs

- Website: https://sensya.app
- Server URL: https://sensya.app/api/mcp/public

Logo is the Sensya logo from the vendor's plugin submission.

## License

MIT
