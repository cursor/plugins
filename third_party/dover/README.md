# Dover

Cursor plugin that connects agents to [Dover](https://dover.com) through Dover's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Manage your Dover hiring pipeline: jobs, candidates, applications, interviews, and team. Search and move candidates through stages, read and add notes, schedule interviews, send candidate emails, and manage tags, all with the signed-in user's Dover permissions.

## Install

Open Cursor Settings -> Plugins, search for Dover, click Install, and complete the sign-in prompt. You can also run `/add-plugin dover`.

## MCP

```json
{
  "mcpServers": {
    "dover": {
      "type": "http",
      "url": "https://app.dover.com/mcp",
      "placement": "server"
    }
  }
}
```

Dover supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Dover account.

## What agents can do

| Tool |
| --- |
| `add_candidate` |
| `add_candidate_note` |
| `add_candidate_profile_emails` |
| `add_candidate_profile_phone_numbers` |
| `add_job` |
| `apply_candidate_tag` |
| `attach_candidate_resume` |
| `cancel_candidate_data_export` |
| `cancel_candidate_interview` |
| `close_job` |
| `create_application_question` |
| `create_candidate_tag` |
| `create_email_template` |
| `create_feedback_form` |
| `create_interview_stage` |
| `create_job_group` |
| `create_offer_template` |
| `create_permission_group` |
| `create_rating_scale` |
| `delete_application_question` |
| `delete_candidate_note` |
| `delete_candidate_profile_email` |
| `delete_candidate_profile_phone_number` |
| `delete_email_template` |
| `delete_feedback_form` |
| `delete_interview_stage` |
| `delete_offer` |
| `delete_offer_template` |
| `delete_permission_group` |
| `delete_rating_scale` |
| `duplicate_job` |
| `find_candidate` |
| `find_possible_duplicate` |
| `find_suggested_candidates` |
| `get_ai_scoring_settings` |
| `get_application` |
| `get_application_signals` |
| `get_bulk_job` |
| `get_candidate` |
| `get_candidate_profile` |
| `get_candidate_resume` |
| `get_candidate_tags` |
| `get_careers_page` |
| `get_careers_page_embed` |
| `get_company_slas` |
| `get_default_job_recruiter` |
| `get_feedback_form` |
| `get_feedback_form_template` |
| `get_interview_plan` |
| `get_interview_prep` |
| `get_interview_stage` |
| `get_job` |
| `get_job_board_posting_checks` |
| `get_job_description` |
| `get_job_settings` |
| `get_job_slas` |
| `get_pipeline_stats` |
| `get_scheduling_preferences` |
| `get_setup_status` |
| `get_sla_report` |
| `get_sla_report_steps` |
| `get_suggested_candidates` |
| `get_top_applications` |
| `invite_referrer` |
| `invite_teammates` |
| `list_ai_scoring_models` |
| `list_application_questions` |
| `list_calendar_events` |
| `list_candidate_data_exports` |
| `list_candidate_emails` |
| `list_candidate_interviews` |
| `list_candidate_profile_emails` |
| `list_candidate_profile_phone_numbers` |
| `list_candidate_tags` |
| `list_careers_page_fonts` |
| `list_custom_fields` |
| `list_email_templates` |
| `list_feedback_forms` |
| `list_interview_plan_options` |
| `list_job_board_postings` |
| `list_job_boards` |
| `list_job_groups` |
| `list_jobs` |
| `list_notification_settings` |
| `list_offer_templates` |
| `list_offers` |
| `list_pending_invitations` |
| `list_permission_groups` |
| `list_rating_scales` |
| `list_referrers` |
| `list_rejection_reasons` |
| `list_teammates` |
| `mark_candidate_hired` |
| `mark_interview_as_scheduled` |
| `merge_duplicate` |
| `move_candidate_to_job` |
| `pause_job` |
| `post_job_to_board` |
| `prepare_add_candidate` |
| `prepare_add_job` |
| `prepare_attach_candidate_resume` |
| `preview_candidate_email` |
| `reactivate_candidate` |
| `reject_candidate` |
| `remove_candidate_tag` |
| `reopen_job` |
| `request_candidate_data_export` |
| `request_feature` |
| `rescore_applicants` |
| `resend_referrer_invite` |
| `reset_job_slas` |
| `resume_ai_scoring` |
| `resume_job` |
| `revoke_invitation` |
| `save_feedback_form` |
| `schedule_candidate_interview` |
| `search_job_locations` |
| `send_candidate_email` |
| `set_ai_scoring_model` |
| `set_applied_rejection_sender` |
| `set_candidate_custom_fields` |
| `set_careers_page_accent_color` |
| `set_careers_page_background_color` |
| `set_careers_page_font` |
| `set_careers_page_logo` |
| `set_company_name` |
| `set_default_job_recruiter` |
| `set_job_board_location` |
| `set_job_careers_page_listing` |
| `set_job_group` |
| `set_job_hiring_contacts` |
| `set_job_member_permissions` |
| `set_job_visibility` |
| `set_notification_setting` |
| `set_referrer_jobs` |
| `set_teammate_deactivated` |
| `set_teammate_permissions` |
| `snooze_candidate` |
| `update_application_question` |
| `update_candidate_interview_status` |
| `update_candidate_note` |
| `update_candidate_profile` |
| `update_candidate_profile_email` |
| `update_candidate_profile_phone_number` |
| `update_candidate_source` |
| `update_candidate_stage` |
| `update_careers_page` |
| `update_company_slas` |
| `update_email_template` |
| `update_feedback_form` |
| `update_interview_stage` |
| `update_job_description` |
| `update_job_scoring_prompt` |
| `update_job_settings` |
| `update_job_slas` |
| `update_offer_template` |
| `update_panel_stage_parts` |
| `update_permission_group` |
| `update_rating_scale` |
| `update_scheduling_preferences` |
| `use_dover_ai_scoring` |

## Docs

- Website: https://dover.com
- MCP Server URL: `https://app.dover.com/mcp`

Logo is the Dover logo from the vendor's plugin submission.

## License

MIT
