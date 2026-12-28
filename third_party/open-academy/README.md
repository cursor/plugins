# Open Academy

Cursor plugin that connects agents to [Open Academy](https://openacademy.dev) through Open Academy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Open Academy is a free, open-source MCP for learning. Connect it to your AI chat and ask it to teach any subject. It checks what you already know, teaches step by step, and brings reviews back so what you learn sticks. You can study a ready-made course or build one from a textbook or your notes.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Open Academy** and click Install.
3. Complete the Open Academy sign-in prompt.

Or run `/add-plugin open-academy`.

## MCP

```json
{
  "mcpServers": {
    "open-academy": {
      "type": "http",
      "url": "https://app.openacademy.dev/api/mcp/study"
    }
  }
}
```

Open Academy uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Open Academy account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Catalog | Browse public courses and lessons, read a shared course outline, check a course's prerequisites, and enroll in or start a course | `list_courses`, `list_lessons`, `read_lesson`, `published_course_outline`, `enroll_published_course`, `start_course`, `course_readiness` |
| Study sessions | Start or resume study, read the current lesson, answer and practice lesson steps, get hints, practise one topic, adjust or end a session | `next_activity`, `current_lesson`, `advance_activity`, `submit_answer`, `practice_lesson_step`, `get_practice_hint`, `explain_lesson_problem`, `hold_lesson_answer`, `study_topic`, `replan_session`, `end_session` |
| Quizzes | Start, grade and review lesson quizzes and timed quizzes, retake a timed quiz, study missed topics and set the quiz time allowance | `start_lesson_quiz`, `finish_lesson_quiz`, `review_lesson_quiz`, `start_timed_quiz`, `timed_quiz_status`, `finish_timed_quiz`, `review_timed_quiz`, `retake_timed_quiz`, `start_quiz_followups`, `set_quiz_time` |
| Placement | Run a placement check to find what the learner already knows | `start_placement`, `placement_question`, `placement_unknown` |
| Papers and projects | Read course papers and projects, save paper notes, and submit paper summaries and project results | `read_paper`, `read_paper_page`, `save_paper_notes`, `submit_paper_summary`, `read_project`, `submit_project` |
| Progress and settings | View the study plan and progress, choose the active course, pause or resume a course, change study focus and update study settings | `study_progress`, `course_progress`, `choose_active_course`, `set_course_enrollment`, `set_study_focus`, `update_study_settings` |
| Skills and memory | Read the skill map, save skill diagnostics, update skill levels from practice, and read or update tutoring memory | `read_skill_map`, `save_skill_diagnostic`, `update_skill_evidence`, `tutoring_memory`, `update_tutoring_memory` |
| Course building | List and open saved work, save and answer private lessons, build or extend a course, edit, preview and export a course, open publishing approval and request catalog inclusion | `list_drafts`, `open_draft`, `save_private_lesson`, `answer_private_lesson`, `build_from_lesson`, `course_extension_context`, `extend_course`, `save_course_draft`, `preview_course`, `export_course`, `publish_course`, `submit_course_to_catalog` |
| Account | Confirm the connected account, or get the link a guest needs to create one | `sign_up` |

## Docs

- Website: https://openacademy.dev
- Server URL: https://app.openacademy.dev/api/mcp/study

Logo is the Open Academy logo from the vendor's plugin submission.

## License

MIT
