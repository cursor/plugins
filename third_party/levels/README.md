# Levels

Cursor plugin that connects agents to [Levels](https://www.levels.com), the metabolic health app built around continuous glucose monitoring, food logging, and lab results, through Levels' official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your glucose readings, spikes, Zones, trends, daily stats, insights, and lab results, with explanations that draw on Levels' own guidance. Log meals (including logging a past meal again item for item), exercise, sleep, weight, water, mindful time, basal body temperature, menstrual flow, and notes, and edit or delete any Log. Manage saved foods and recipes, answer check-ins, and add manually entered lab results.

**This plugin handles personal health data.** Everything the server returns — glucose, meals, weight, sleep, menstrual flow, lab results, health document summaries, coach messages — is your own health information, and it leaves Levels and is processed by the AI model and tools you use it with. Connect it only if you are comfortable with that.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Levels**.
3. Click **Install**, then complete the Levels sign-in prompt, review what the connection will be able to do, and click **Allow**.

Or run `/add-plugin levels` in chat.

## MCP

```json
{
  "mcpServers": {
    "levels": {
      "type": "http",
      "url": "https://app.levels.com/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Levels' authorization server at `app.levels.com`. Cursor registers itself and prompts for Levels sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the `levels` scope (plus `offline_access` for refresh tokens). Each user signs in with their own Levels account, and the connection only reaches that user's data (and, for Coaches, the data of Clients who have consented).

## Before you connect

You need an active Levels membership or a Levels Coach account; free accounts cannot connect, and Levels is available in the US only. The connection is included with the membership at no extra cost.

The Levels approval page shows which account you are signed in as (with a **Not you?** link to switch), which app is asking to connect, and what it will be able to do:

- See your Levels data: profile, glucose, Zones, Logs, check-ins, lab results, health document summaries, program, insights, and coach messages.
- Add, change, and delete your Logs, check-in answers, and manually entered lab results.

Levels emails you whenever a new app connects to your account.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Profile & program | `get_profile`, `get_program` | `set_program`, `set_habit`, `remove_habit` |
| Glucose | `get_glucose_readings`, `get_glucose_spikes`, `get_glucose_summary`, `get_zones`, `get_day_stats`, `get_trends`, `get_insights` | — |
| Logs | `list_logs`, `get_log` | `create_log`, `create_food_log`, `log_meal_again`, `update_log`, `update_food_log`, `delete_log` |
| Saved foods & recipes | `list_saved_foods` | `create_custom_food`, `update_custom_food`, `create_recipe`, `update_recipe`, `delete_saved_food` |
| Check-ins | `get_check_ins` | `save_check_in_answer`, `delete_check_in_answer` |
| Labs & health documents | `get_lab_results`, `get_lab_upload_link`, `list_health_documents` | `save_manual_lab_results`, `delete_manual_lab_results` |
| Coach messages | `list_message_threads`, `get_message_thread` | — |
| Coaching | `list_clients` | — |
| Levels content | `search_levels_content` | — |

Public connector listings enumerate 38 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; it requires sign-in before it lists tools, so see the [Levels connector listing](https://claude.com/marketplace/connectors/levels) for a current public list. Call `get_profile` as a read-only smoke test after connecting.

## Notes

- **Edit and delete are write actions on your health record.** `update_log`, `update_food_log`, `delete_log`, `delete_check_in_answer`, `delete_manual_lab_results`, `delete_saved_food`, and `remove_habit` change or remove data in your Levels account, and deletions cannot be undone from the agent. Anything logged through the agent appears in the Levels app like any other entry. Review what the agent proposes before confirming.
- Levels data is wellness information, not a diagnosis or medical advice.
- Coaches can read data for Clients who have given consent, but can never change a Client's data.
- Your password, health document files, and lab report PDFs are never shared with the connection; `list_health_documents` returns summaries.
- If your membership lapses, the connection pauses and resumes once the membership is active again. A connection also ends when your password changes, the plugin is removed, or it goes unused for 30 days; reconnect from Cursor.
- Each app keeps one connection per Levels account, so connecting on a second device ends the first.
- A meal logged with zero macros means Levels could not identify the foods; ask the agent to fix the meal or log it again with totals.
- Revoke access by disconnecting the plugin in Cursor. Changing your Levels password disconnects every connected app at once; do that right away if you get a "connected to your Levels account" email for an app you don't recognize.

## Docs

- How to connect your AI assistant to Levels: https://support.levels.com/article/778-how-to-connect-your-ai-assistant-to-levels-claude-chatgpt-grok
- Connect Levels to your AI app: https://app.levels.com/ai-connector
- Levels AI assistants overview: https://www.levels.com/ai-assistants
- Server URL: https://app.levels.com/mcp

Logo is Levels' official "L" icon, the `levels-icon.svg` published on levels.com, rasterized to 256×256.

## License

MIT
