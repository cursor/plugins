# Jakssem Inc.

Cursor plugin that connects agents to [Jakssem Inc.](https://www.jakssem.com) through Jakssem Inc.'s hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Jakssem (작쌤) is a Korean app for classical music lessons and music academy management. Students and parents check upcoming lessons, attendance, homework and tuition due, request absences or reschedules, and book academy practice rooms. Academy owners and teachers see today's lessons, mark attendance, and send lesson notes and tuition notices. Every write runs only after the user confirms. No payments; children under 14 cannot connect. Results are mostly in Korean.

## Install

Open Cursor Settings -> Plugins, search for Jakssem Inc., click Install, and complete the sign-in prompt. You can also run `/add-plugin jakssem`.

## MCP

```json
{
  "mcpServers": {
    "jakssem": {
      "type": "http",
      "url": "https://www.jakssem.com/mcp",
      "placement": "server"
    }
  }
}
```

Jakssem supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Jakssem account.

## What agents can do

| Tool |
| --- |
| `find_academy_contact` |
| `find_contests` |
| `find_lesson_teachers` |
| `get_academy_students` |
| `get_academy_today` |
| `get_attendance_history` |
| `get_billing_amounts` |
| `get_billing_history` |
| `get_kid_school` |
| `get_lesson_changes` |
| `get_lesson_summary` |
| `get_my_attendance` |
| `get_my_homework` |
| `get_my_tuition` |
| `get_my_upcoming` |
| `get_pending_requests` |
| `get_piece_progress` |
| `get_room_availability` |
| `get_students_home_practice` |
| `get_teacher_needs` |
| `get_teacher_week` |
| `get_today_brief` |
| `get_whats_new` |

## Docs

- Website: https://www.jakssem.com
- MCP Server URL: `https://www.jakssem.com/mcp`

Logo is the Jakssem Inc. logo from the vendor's plugin submission.

## License

MIT
