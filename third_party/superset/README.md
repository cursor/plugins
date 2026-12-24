# Superset

Cursor plugin that connects agents to [Superset](https://supersetapp.com) through Superset's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask for any workout in Grok, and log each set with an interactive workout player. Members and coaches can access their Superset programs too: coaches build and assign programs, clients and members train them.

## Install

In Cursor, open **Settings -> Plugins**, search for **Superset**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin superset
```

## MCP

```json
{
  "mcpServers": {
    "superset": {
      "type": "http",
      "url": "https://www.supersetapp.com/api/mcp"
    }
  }
}
```

Superset supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Superset account.

## What agents can do

| Tool |
| --- |
| `add_client` |
| `add_client_habit` |
| `add_exercise_to_workout` |
| `add_program_workouts` |
| `adjust_client_workout` |
| `adjust_my_workout` |
| `archive_client` |
| `archive_client_habit` |
| `archive_program` |
| `assign_client_program` |
| `book_client_class` |
| `book_client_session` |
| `book_my_session` |
| `build_workout_draft` |
| `cancel_client_class` |
| `cancel_client_session` |
| `cancel_my_session` |
| `client_readiness_checkin` |
| `close_product_listing` |
| `compare_coach_performance` |
| `complete_client_session` |
| `complete_client_workout` |
| `complete_workout` |
| `copy_program_week` |
| `create_client_program` |
| `create_client_workout` |
| `create_my_workout` |
| `create_program_template` |
| `create_session_pack_plan` |
| `delete_program_workout` |
| `discard_client_workout_session` |
| `discard_workout_session` |
| `edit_client_exercises` |
| `edit_client_session_pack` |
| `edit_session_pack_plan` |
| `end_purchase_access` |
| `get_class_utilization` |
| `get_client_billing` |
| `get_client_calendar` |
| `get_client_checkins` |
| `get_client_details` |
| `get_client_exercise_alternatives` |
| `get_client_exercise_history` |
| `get_client_habits` |
| `get_client_max_lifts` |
| `get_client_profile` |
| `get_client_program` |
| `get_client_recovery` |
| `get_client_schedule` |
| `get_client_sessions` |
| `get_client_workout_session` |
| `get_client_workouts` |
| `get_coach_commissions` |
| `get_exercise_history` |
| `get_lead_answers` |
| `get_my_bookings` |
| `get_my_checkin_questions` |
| `get_my_checkins` |
| `get_my_exercise_alternatives` |
| `get_my_habits` |
| `get_my_max_lifts` |
| `get_my_nutrition` |
| `get_my_pending_activities` |
| `get_my_profile_stats` |
| `get_my_program` |
| `get_my_recovery` |
| `get_my_schedule` |
| `get_my_sessions` |
| `get_my_workout` |
| `get_my_workouts` |
| `get_prepared_workout` |
| `get_program` |
| `get_revenue_summary` |
| `get_roster_summary` |
| `get_workout_session` |
| `give_client_session_pack` |
| `import_clients` |
| `list_clients` |
| `list_coach_exercises` |
| `list_coach_programs` |
| `list_leads` |
| `list_my_coaches` |
| `list_products` |
| `list_session_pack_plans` |
| `list_upcoming_sessions` |
| `log_client_set` |
| `log_my_foods` |
| `log_my_habit` |
| `log_set` |
| `manage_my_activity` |
| `mark_client_session_no_show` |
| `mark_client_session_paid` |
| `move_client_workouts` |
| `move_program_workout` |
| `my_readiness_checkin` |
| `open_product_listing` |
| `prepare_my_profile_workout` |
| `remove_client_workouts` |
| `remove_my_foods` |
| `rename_program` |
| `rename_program_workout` |
| `replace_my_workout_exercise` |
| `reschedule_client_session` |
| `reserve_my_class` |
| `restore_program` |
| `save_coach_exercises` |
| `save_prepared_workout` |
| `save_workout_draft` |
| `schedule_client_workouts` |
| `search_coach_exercises` |
| `search_exercises` |
| `set_client_macros` |
| `set_client_weight_unit_preference` |
| `set_my_gym` |
| `set_my_rest_timer` |
| `set_my_weight_unit_preference` |
| `set_program_cover` |
| `show_next_exercise` |
| `start_client_workout` |
| `start_coach_trial` |
| `start_workout` |
| `submit_feedback` |
| `submit_my_checkin` |
| `suggest_next_exercise` |
| `unassign_client_program` |
| `update_client_habit` |
| `update_client_profile` |
| `update_client_session_exercise` |
| `update_my_profile` |
| `update_my_session_exercise` |

## Docs

- Website: https://supersetapp.com
- MCP Server: https://www.supersetapp.com/api/mcp

Logo is the Superset logo from the vendor's plugin submission.

## License

MIT
