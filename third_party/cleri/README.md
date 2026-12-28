# Cleri

Cursor plugin that connects agents to [Cleri](https://cleri.ai) through Cleri's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Talk to your field service software: schedule jobs, send estimates and invoices, get paid, and keep every property's details and history in one place.

## Install

In Cursor, open **Settings -> Plugins**, search for **Cleri**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin cleri
```

## MCP

```json
{
  "mcpServers": {
    "cleri": {
      "type": "http",
      "url": "https://cleribot.cleri.ai/mcp"
    }
  }
}
```

Cleri uses OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Cleri account.

## What agents can do

### Customers and Properties

| Tool | Description |
| --- | --- |
| `customers_create` | Create a customer |
| `customers_get` | Get a customer |
| `customers_search` | Search customers |
| `customers_update` | Update a customer |
| `property_areas_add` | Add a property area |
| `property_areas_get` | Get a property area |
| `property_areas_list` | List property areas |
| `property_areas_update` | Update a property area |

### Assessments

| Tool | Description |
| --- | --- |
| `assessment_job_details_get` | Get assessment job details |
| `assessment_jobs_find_on_criterion` | Find assessment jobs by criterion |
| `assessment_property_notes_add` | Add assessment property notes |
| `assessment_property_notes_get` | Get assessment property notes |
| `assessment_scheduler_schedule` | Schedule an assessment |
| `assessment_scheduler_reschedule` | Reschedule an assessment |

### Jobs

| Tool | Description |
| --- | --- |
| `jobs_create` | Create a job |
| `quick_job_create` | Create a quick job |
| `jobs_fetch` | Fetch jobs |
| `jobs_fetch_details` | Fetch job details |
| `jobs_find_on_criteria` | Find jobs by criteria |
| `jobs_find_schedule` | Find job schedules |
| `job_status_update_status` | Update a job's status |
| `job_execution_start` | Start job execution |
| `job_execution_end` | End job execution |

### Job Scheduling

| Tool | Description |
| --- | --- |
| `job_scheduler_view_schedule` | View the job schedule |
| `job_scheduler_schedule_job` | Schedule a job |
| `job_scheduler_set_schedule` | Set a job schedule |
| `job_scheduler_move_job` | Move a scheduled job |
| `job_scheduler_unschedule_job` | Unschedule a job |

### Job Resources

| Tool | Description |
| --- | --- |
| `job_resources_assign_asset` | Assign an asset to a job |
| `job_resources_assign_labor` | Assign labor to a job |
| `job_resources_assign_material` | Assign a material to a job |
| `job_resources_assign_misc_cost` | Assign a miscellaneous cost to a job |
| `job_resources_assign_observation` | Assign an observation to a job |
| `job_resources_assign_subcontractor` | Assign a subcontractor to a job |
| `job_resources_update_asset` | Update an asset on a job |
| `job_resources_update_labor` | Update labor on a job |
| `job_resources_update_material` | Update a material on a job |
| `job_resources_update_misc_cost` | Update a miscellaneous cost on a job |
| `job_resources_update_observation` | Update an observation on a job |
| `job_resources_update_subcontractor` | Update a subcontractor on a job |

### Work Requirements and Work Orders

| Tool | Description |
| --- | --- |
| `work_requirements_create` | Create work requirements |
| `work_requirements_get` | Get work requirements |
| `work_requirements_update` | Update work requirements |
| `work_order_financials_get` | Get work order financials |
| `work_order_overbilling` | Work with work order overbilling |

### Services and Service Items

| Tool | Description |
| --- | --- |
| `services_create` | Create a service |
| `services_list` | List services |
| `services_update` | Update a service |
| `service_items_create` | Create service items |
| `service_items_retrieve` | Retrieve service items |
| `service_items_update` | Update service items |
| `service_item_conversion_create` | Create a service item conversion |
| `bundles_add` | Add a bundle |
| `bundles_list` | List bundles |
| `bundles_update` | Update a bundle |

### Materials and Assets

| Tool | Description |
| --- | --- |
| `materials_create` | Create a material |
| `materials_list` | List materials |
| `materials_update` | Update a material |
| `assets_create` | Create an asset |
| `assets_list` | List assets |
| `assets_update` | Update an asset |

### Estimates and Invoices

| Tool | Description |
| --- | --- |
| `send_estimate_send` | Send an estimate |
| `send_recipients_preview` | Preview recipients before sending |
| `invoice_create_blank` | Create a blank invoice |
| `invoice_generate` | Generate an invoice |
| `invoice_get_details` | Get invoice details |
| `invoice_filter_on_criteria` | Filter invoices by criteria |
| `invoice_update_details` | Update invoice details |
| `invoice_update_jobs` | Update the jobs on an invoice |
| `invoice_send` | Send an invoice |

### Payments and Installment Plans

| Tool | Description |
| --- | --- |
| `payment_filter_on_criteria` | Filter payments by criteria |
| `payment_total_details` | Get payment total details |
| `installment_plan_create` | Create an installment plan |
| `installment_plan_get` | Get an installment plan |
| `installment_plan_invoice_installment` | Invoice an installment from a plan |

### Employees and Teams

| Tool | Description |
| --- | --- |
| `employees_create` | Create an employee |
| `employees_search` | Search employees |
| `employees_update` | Update an employee |
| `teams_list` | List teams |
| `todays_team_view` | View today's team |
| `todays_team_available_employees` | List employees available for today's team |
| `todays_team_replace_employee` | Replace an employee on today's team |
| `todays_team_undo_last_change` | Undo the last change to today's team |

### Help

| Tool | Description |
| --- | --- |
| `cleri_help` | Get help with Cleri |

## Docs

- Website: https://cleri.ai
- MCP Server URL: https://cleribot.cleri.ai/mcp

Logo is the Cleri logo from the vendor's plugin submission.

## License

MIT
