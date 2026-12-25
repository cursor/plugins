# Plumbers with AI

Cursor plugin that connects agents to [Plumbers with AI](https://plumberswithai.com.au) through Plumbers with AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Set out jobs and do the plumbing take-off on your own building plans. For plumbers in Australia: ask for the set out, the water rough in or the whole take off, and the points and pipe lines go on the plan in your Plumbers with AI account. Then ask for the materials list or count a fitting. One undo takes a drawing back off. You need an active Plumbers with AI account.

## Install

In Cursor, open **Settings -> Plugins**, search for **Plumbers with AI**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin plumbers-with-ai
```

## MCP

```json
{
  "mcpServers": {
    "plumbers-with-ai": {
      "type": "http",
      "url": "https://app.plumberswithai.com.au/mcp"
    }
  }
}
```

Plumbers with AI supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Plumbers with AI account.

## What agents can do

### Jobs, Clients, and Plans

| Tool | Description |
| --- | --- |
| `find_jobs` | Search and list plumbing jobs in your account. |
| `get_job` | Retrieve details for a specific job. |
| `find_clients` | Search clients in your account. |
| `get_plan_page` | Inspect a page of a building plan. |
| `get_plan_labels` | Read labels and annotations on a building plan. |
| `get_lines` | Inspect drawn pipe lines on a plan. |
| `download_plans` | Download building plans for a job. |
| `export_with_marks` | Export a plan with take-off markings applied. |
| `attention` | List items or jobs needing attention. |

### Materials, Counts, and Pricing

| Tool | Description |
| --- | --- |
| `get_materials_list` | Retrieve the bill of materials for a job. |
| `count_items` | Count fittings and fixtures on a job plan. |
| `search_materials` | Search available plumbing materials. |
| `get_material_price` | Look up pricing for a specific material. |
| `get_rates` | Read configured labor and material rates. |
| `get_rough_in_kit` | Inspect rough-in kit components. |
| `prices_and_quotes` | View pricing and quote summaries. |

### Set-out and Drawing

| Tool | Description |
| --- | --- |
| `get_setups` | Read saved set-out and drawing setups. |
| `job_setups` | Configure setups for a job. |
| `set_setout_rule` | Update a set-out rule. |
| `place_setout_points` | Place plumbing set-out points on a plan. |
| `place_rough_in_points` | Place water rough-in points on a plan. |
| `draw_lines` | Draw pipe lines on a plan. |
| `draw_rough_in_lines` | Draw water rough-in lines on a plan. |
| `draw_suspended_sewer` | Draw suspended sewer lines on a plan. |
| `undo_ai_drawing` | Undo an AI-generated drawing step on a plan. |
| `propose_change` | Propose a plan change for in-app approval. |
| `apply_change` | Apply an approved change. |
| `discard_change` | Discard a proposed change. |

### Account, Settings, and App Navigation

| Tool | Description |
| --- | --- |
| `whoami` | Check the signed-in user and account details. |
| `get_settings` | Read account settings. |
| `change_settings` | Update account settings. |
| `screen_status` | Check the current state of the open app screen. |
| `open_in_app` | Open a job or plan view in the app. |
| `show_me` | Highlight an element in the open app view. |
| `whats_new` | View recent product updates. |
| `help_search` | Search Plumbers with AI help documentation. |

## Docs

- Website: https://plumberswithai.com.au
- MCP server URL: `https://app.plumberswithai.com.au/mcp`

Logo is the Plumbers with AI logo from the vendor's plugin submission.

## License

MIT
