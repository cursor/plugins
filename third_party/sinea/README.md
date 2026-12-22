# Sinea

Cursor plugin that connects agents to [Sinea](https://sinea.se) through Sinea's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Sinea helps university students plan study sessions, find course material, practise past exam questions and review mistakes with spaced repetition.

## Install

In Cursor, open **Settings -> Plugins**, search for **Sinea**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin sinea`.

## MCP

```json
{
  "mcpServers": {
    "sinea": {
      "type": "http",
      "url": "https://sinea.se/api/mcp"
    }
  }
}
```

Sinea supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | Tools |
| --- | --- |
| Courses & Materials | `add_my_courses`, `get_course_info`, `course_structure`, `course_rules`, `add_course_material`, `update_course_material`, `search_course_material`, `read_course_page`, `merge_area`, `remove`, `canvas_import`, `get_canvas_import_status` |
| Study Planning & Schedule | `get_status`, `get_study_status`, `get_schedule`, `schedule`, `progress`, `get_guide`, `set_help_style`, `show_study_view`, `study_view_data`, `study_view_image` |
| Exams & Practice | `search_exam_index`, `add_exam_tasks`, `reserve_exams`, `set_exam_date`, `add_facit_requirement`, `get_facit_requirements`, `quiz`, `flashcards`, `report_result`, `result_followup` |
| Spaced Repetition & Mistakes | `get_due_repetitions`, `get_repetition_preview`, `record_repetition`, `log_error`, `update_error` |

## Docs

- Website: https://sinea.se
- MCP server: https://sinea.se/api/mcp

Logo is the Sinea logo from the vendor's plugin submission.

## License

MIT
