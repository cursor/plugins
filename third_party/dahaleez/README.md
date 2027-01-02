# Dahaleez

Cursor plugin that connects agents to [Dahaleez](https://rudood.dahaleez.ai) through Dahaleez's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make fun, personalized forms by asking for them. Rudood builds the questions, branching logic and design, shows a live preview, and publishes one link that works in English and Arabic. Ask where people stop, or read the answers you allow. Use it for surveys, sign-ups, RSVPs, applications and feedback. Free, with no limit on forms or responses.

## Install

Open Cursor Settings -> Plugins, search for **Dahaleez**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin dahaleez
```

## MCP

```json
{
  "mcpServers": {
    "dahaleez": {
      "type": "http",
      "url": "https://rudood.dahaleez.ai/mcp"
    }
  }
}
```

Dahaleez requires OAuth sign-in.

## What agents can do

### Workspace

| Tool | Description |
| --- | --- |
| `get_workspace` | Show the connected Workspace's ID, name, slug, and data region. |
| `list_workspace_members` | List the Workspace's members with their roles, and pending invitations. |
| `get_mcp_connection_brief` | Get the MCP server URL, the scopes that can be granted, and setup steps for connecting other agents. |
| `get_job` | Check a background job's status and progress. |
| `submit_feedback` | Send product feedback you approve to the Rudood team. |

### Forms

| Tool | Description |
| --- | --- |
| `open_form` | Open a published form so you can answer it in the conversation. |
| `create_form` | Create a form, optionally with pages of built-in blocks, inline text, and an ending. |
| `list_forms` | List the Workspace's forms, newest first, with draft revisions and latest published versions. |
| `get_form` | Get one form's summary, including its draft revision, latest published version, and archive status. |
| `rename_form` | Change a form's name. |
| `archive_form` | Archive a form so it leaves the default form list. |
| `duplicate_form` | Create a new form from a copy of another form's current draft. |
| `get_form_guide` | Get a guide to built-in block types, logic expressions, or draft operations by topic. |
| `get_form_settings` | Read the settings for repeat submissions, analytics, closing date, and total submission limit. |
| `update_form_settings` | Change repeat submissions, analytics, or closing rules. |

### Drafts

| Tool | Description |
| --- | --- |
| `get_draft_outline` | Get a compact outline of the draft in one language, with its revision and diagnostics. |
| `get_draft` | Get the full draft, including all languages, logic, routing rules, and diagnostics. |
| `apply_operations` | Edit a draft with a batch of operations that all succeed or none do. |
| `apply_spec` | Build or restructure a draft from a whole or partial form spec in one call. |
| `undo_draft_change` | Undo your latest draft edit or redo. |
| `redo_draft_change` | Reapply your most recently undone draft change. |
| `revert_draft_revision` | Revert one draft revision by any author while keeping unrelated edits. |
| `get_operation_history` | List the draft's changes, newest first, with who made each one. |
| `get_draft_changes` | Get the draft's revisions after a given revision, oldest first. |
| `get_form_presence` | List the agents editing the draft now. |

### Preview and publishing

| Tool | Description |
| --- | --- |
| `preview_form` | Render one screen of the draft or a published version as a respondent sees it. |
| `get_preview_link` | Create a short-lived preview link where answers are not saved or counted in analytics. |
| `simulate_path` | Play a draft or published version with a set of answers to test its path. |
| `get_publication_proof` | Review each changed screen before publishing, with who made each change and how many collected answers it affects. |
| `publish_form` | Publish the draft as a new version that respondents see from now on. |
| `list_versions` | List the form's published versions, newest first, with who published each. |
| `get_version` | Get one published version's form spec and the component versions it uses. |
| `diff_versions` | Compare a draft with a published version, or two published versions. |
| `revert_to_version` | Make an earlier published version live again. |

### Design and themes

| Tool | Description |
| --- | --- |
| `save_design_tokens` | Save a W3C Design Tokens document as the form's theme. |
| `get_design_tokens` | Get the design tokens the draft's theme uses. |
| `check_design_tokens` | Check a design tokens document against the contrast requirements without changing the draft. |
| `get_design_system_coverage` | Report how much of the draft its design system draws. |
| `set_theme_components` | Change individual mappings from built-in blocks to Workspace component versions. |
| `apply_design_system` | Apply a design system's tokens and component mappings to the draft theme. |
| `create_design_system` | Save a reusable Workspace theme with design tokens and optional components. |
| `update_design_system` | Save a complete replacement as the design system's next version. |
| `get_design_system` | Get the design tokens and component mappings in one design system version. |
| `list_design_systems` | List the latest version of each Workspace design system. |

### Components and SDK

| Tool | Description |
| --- | --- |
| `upload_component` | Upload a UI SDK component as source files and a manifest. |
| `list_components` | List the Workspace's uploaded components with their kind and newest version. |
| `get_component_contract` | Get a component version's props schema and, for an input block, its value type and schema. |
| `get_component_guide` | Get the UI SDK catalog, an example upload for each component kind, and the acceptance checks. |
| `list_sdk_origins` | List the web origins whose pages may render the Workspace's published forms with the Headless SDK. |
| `set_sdk_origins` | Replace the web origins allowed to render the Workspace's published forms with the Headless SDK. |

### Sharing and domains

| Tool | Description |
| --- | --- |
| `get_share_options` | Get the form's hosted link, its open or closed state, a URL template for hidden fields and UTM tags, and embed snippets. |
| `get_share_preview` | Read the title, description, and image shown when someone shares the hosted link. |
| `set_share_preview` | Replace the hosted link's preview title, description, and image without publishing. |
| `list_custom_domains` | List the hostnames claimed by the Workspace and their verification status. |
| `get_custom_domain` | Read a domain claim and its required TXT and CNAME records. |
| `add_custom_domain` | Claim a public subdomain for the Workspace and get its DNS records. |
| `verify_custom_domain` | Check DNS ownership, routing, and certificate readiness for a domain. |
| `set_primary_custom_domain` | Choose the active hostname used for new hosted links. |
| `remove_custom_domain` | Stop serving a hostname and release its claim. |

### Responses

| Tool | Description |
| --- | --- |
| `list_responses` | List responses, filtered by form, version, status, source, and creation time. |
| `get_response` | Get one response with its answers. |
| `get_upload_download` | Get a short-lived download link for a file uploaded in a response. |
| `export_responses` | Export a published version's responses as CSV or newline-delimited JSON, up to 10,000 rows. |
| `summarize_responses` | Summarize the responses of one published version or the form's latest one. |
| `delete_response` | Permanently delete a response, its answers, its submission, and its uploaded files. |

### Analytics

| Tool | Description |
| --- | --- |
| `get_form_analytics` | Get traffic and completion for a form's published versions over a range of days. |
| `get_funnel` | Get the step-by-step funnel of one published version, with drop-off and dwell time. |
| `get_block_insights` | Get reach, dwell time, drop-off, validation issues, and skip rates for each input block. |
| `compare_version_analytics` | Compare 2 to 5 published versions of a form over the same days. |

### Integrations

| Tool | Description |
| --- | --- |
| `create_integration` | Send a form's events to a webhook, Slack, Microsoft Teams, email recipients, or a Google Sheet. |
| `list_integrations` | List the Workspace's integrations, or those that receive one form's events. |
| `update_integration` | Change an integration's name, events, sensitive answers, or destination, or turn it on or off. |
| `delete_integration` | Delete an integration and its delivery log. |
| `rotate_webhook_secret` | Issue a new signing secret for a webhook, with both secrets valid for 24 hours. |
| `preview_test_event` | Preview an integration's test event JSON without sending it. |
| `send_test_event` | Send one test event with sample answers to an integration. |
| `list_deliveries` | List an integration's deliveries, newest first, with status and every attempt's outcome. |
| `redeliver_deliveries` | Send deliveries again with a fresh 72-hour retry window. |

## Docs

- Website: https://rudood.dahaleez.ai
- MCP server: https://rudood.dahaleez.ai/mcp

Logo is the Dahaleez logo from the vendor's plugin submission.

## License

MIT
