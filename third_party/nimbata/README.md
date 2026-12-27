# Nimbata

Cursor plugin that connects agents to [Nimbata](https://www.nimbata.com) through Nimbata's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Know which marketing drives your calls. Ask about every call, source and campaign in Nimbata, and set up your tracking without leaving the chat.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Nimbata**.
3. Click **Install**, then complete the Nimbata sign-in prompt.

Or run `/add-plugin nimbata` in chat.

## MCP

```json
{
  "mcpServers": {
    "nimbata": {
      "type": "http",
      "url": "https://mcp.nimbata.com/mcp"
    }
  }
}
```

Nimbata uses OAuth sign-in with your Nimbata account, so there is no client ID or API key to configure. Each person signs in with their own Nimbata account.

## What agents can do

### Calls

| Tool | Description |
| --- | --- |
| `calls_search` | Search calls |
| `call_get` | Get call details |
| `call_update` | Update a call |
| `call_tags_add` | Add tags to a call |
| `call_tags_remove` | Remove tags from a call |
| `call_transcripts_search` | Search call transcripts |
| `calls_first_by_caller` | Find the first call from each caller |
| `calls_export` | Export calls |
| `call_deliveries_get` | Get delivery details for a call |
| `sms_logs_search` | Search SMS logs |

### Call Analytics

| Tool | Description |
| --- | --- |
| `call_analytics_summary` | Get a summary of call analytics |
| `call_analytics_metrics` | Get call analytics metrics |
| `call_analytics_fields_list` | List fields available in call analytics |
| `call_analytics_breakdown` | Break down call analytics by field |
| `call_analytics_distribution` | Get the distribution of calls |
| `call_analytics_trend` | Get call trends over time |
| `call_analytics_caller_journeys` | Analyze caller journeys |
| `call_analytics_visit_conversion` | Analyze conversion from visits to calls |
| `call_analytics_org_comparison` | Compare call analytics across organizations |

### Forms

| Tool | Description |
| --- | --- |
| `forms_list` | List forms |
| `form_submissions_search` | Search form submissions |
| `form_submission_get` | Get form submission details |
| `form_submission_update` | Update a form submission |
| `form_submission_tags_add` | Add tags to a form submission |
| `form_submission_tags_remove` | Remove tags from a form submission |
| `form_analytics_breakdown` | Break down form analytics by field |
| `form_analytics_trend` | Get form submission trends over time |

### Call Flows & Destinations

| Tool | Description |
| --- | --- |
| `call_flows_list` | List call flows |
| `call_flow_get` | Get call flow details |
| `call_flow_authoring_context` | Get the context needed to author a call flow |
| `call_flow_create` | Create a call flow |
| `call_flow_update` | Update a call flow |
| `call_flow_delete` | Delete a call flow |
| `call_flow_assign` | Assign a call flow |
| `call_flow_unassign` | Unassign a call flow |
| `destinations_list` | List call destinations |
| `destination_create` | Create a call destination |
| `destination_delete` | Delete a call destination |

### Tracking Numbers & Sources

| Tool | Description |
| --- | --- |
| `tracking_numbers_list` | List tracking numbers |
| `tracking_number_get` | Get tracking number details |
| `tracking_number_update` | Update a tracking number |
| `tracking_numbers_update` | Update multiple tracking numbers |
| `tracking_sources_list` | List tracking sources |
| `tracking_source_create` | Create a tracking source |
| `tracking_source_update` | Update a tracking source |
| `tracking_source_parameter_add` | Add a parameter to a tracking source |
| `tracking_source_delete` | Delete a tracking source |
| `tracking_sources_copy` | Copy tracking sources |

### Tracking Code & Google Pools

| Tool | Description |
| --- | --- |
| `tracking_code_get` | Get the tracking code |
| `tracking_code_update` | Update the tracking code |
| `tracking_code_publish` | Publish the tracking code |
| `tracking_code_unpublish` | Unpublish the tracking code |
| `tracking_code_install_check` | Check whether the tracking code is installed |
| `google_pool_accounts_list` | List Google accounts for number pools |
| `google_pool_properties_list` | List Google properties for number pools |
| `google_pool_check` | Check a Google number pool |

### Tags & Custom Fields

| Tool | Description |
| --- | --- |
| `tags_list` | List tags |
| `tag_create` | Create a tag |
| `tag_update` | Update a tag |
| `tag_delete` | Delete a tag |
| `tags_copy` | Copy tags |
| `tags_reorder` | Reorder tags |
| `tag_category_create` | Create a tag category |
| `tag_category_update` | Update a tag category |
| `tag_category_delete` | Delete a tag category |
| `custom_fields_list` | List custom fields |
| `custom_field_get` | Get custom field details |
| `custom_field_create` | Create a custom field |
| `custom_field_update` | Update a custom field |
| `custom_field_options_add` | Add options to a custom field |
| `custom_fields_delete` | Delete custom fields |
| `custom_fields_restore` | Restore deleted custom fields |

### Workflows

| Tool | Description |
| --- | --- |
| `workflows_list` | List workflows |
| `workflow_get` | Get workflow details |
| `workflow_authoring_context` | Get the context needed to author a workflow |
| `workflow_create` | Create a workflow |
| `workflow_update` | Update a workflow |
| `workflow_duplicate` | Duplicate a workflow |
| `workflow_publish` | Publish a workflow |
| `workflow_unpublish` | Unpublish a workflow |
| `workflows_copy` | Copy workflows |
| `workflows_reorder` | Reorder workflows |
| `workflows_delete` | Delete workflows |

### Email & Slack Alerts

| Tool | Description |
| --- | --- |
| `email_alerts_list` | List email alerts |
| `email_alert_get` | Get email alert details |
| `email_alert_authoring_context` | Get the context needed to author an email alert |
| `email_alert_create` | Create an email alert |
| `email_alert_update` | Update an email alert |
| `email_alert_delete` | Delete an email alert |
| `email_alerts_copy` | Copy email alerts |
| `slack_channels_list` | List Slack channels |
| `slack_alerts_list` | List Slack alerts |
| `slack_alert_get` | Get Slack alert details |
| `slack_alert_authoring_context` | Get the context needed to author a Slack alert |
| `slack_alert_create` | Create a Slack alert |
| `slack_alert_update` | Update a Slack alert |
| `slack_alert_delete` | Delete a Slack alert |
| `slack_alerts_copy` | Copy Slack alerts |

### Webhooks & Integrations

| Tool | Description |
| --- | --- |
| `webhooks_list` | List webhooks |
| `webhook_get` | Get webhook details |
| `webhook_fields_list` | List fields available to webhooks |
| `webhook_create` | Create a webhook |
| `webhook_update` | Update a webhook |
| `webhook_delete` | Delete a webhook |
| `webhooks_copy` | Copy webhooks |
| `integrations_list` | List integrations |
| `integration_events_list` | List integration events |

### Spam Callers

| Tool | Description |
| --- | --- |
| `spam_callers_list` | List spam callers |
| `spam_caller_add` | Add a spam caller |
| `spam_caller_remove` | Remove a spam caller |
| `spam_callers_copy` | Copy spam callers |

### Account, Projects & Users

| Tool | Description |
| --- | --- |
| `account_get` | Get account details |
| `orgs_list` | List organizations |
| `projects_list` | List projects |
| `project_get` | Get project details |
| `project_create` | Create a project |
| `project_update` | Update a project |
| `users_list` | List users |
| `users_search` | Search users |
| `user_projects_list` | List a user's projects |
| `roles_list` | List user roles |
| `audit_events_search` | Search audit events |
| `audit_event_get` | Get audit event details |
| `help_search` | Search help content |
| `help_get` | Get a help article |

## Docs

- Website: https://www.nimbata.com
- Server URL: https://mcp.nimbata.com/mcp

Logo is the Nimbata logo from the vendor's plugin submission.

## License

MIT
