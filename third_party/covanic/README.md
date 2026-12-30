# Covanic

Cursor plugin that connects agents to [Covanic](https://covanic.com) through Covanic's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

The all-in-one home for your organization: create docs, boards and tasks together, talk in channels, publish it all as your website, and run memberships.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Covanic**.
3. Click **Install**, then complete the Covanic sign-in prompt.

Or run `/add-plugin covanic` in chat.

## MCP

```json
{
  "mcpServers": {
    "covanic": {
      "type": "http",
      "url": "https://mcp.covanic.com/mcp"
    }
  }
}
```

Covanic supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Category | Tools |
| --- | --- |
| Boards | `board_get`, `board_list`, `board_list_elements` |
| Channels & Messaging | `channel_get`, `channel_list`, `comment_get`, `comment_list`, `message_get`, `message_list`, `message_search` |
| Documents & Folders | `document_get`, `document_get_version`, `document_list`, `document_list_versions`, `folder_get`, `folder_list` |
| Guides & Search | `covanic_guide`, `page_builder_guide`, `search_objects`, `subject_get`, `subject_list`, `subject_search`, `tag_list` |
| Media | `media_get`, `media_get_url`, `media_list`, `media_upload_status` |
| Memberships | `membership_list_approvers`, `membership_member_list`, `membership_offer_get`, `membership_offer_list`, `membership_request_list`, `membership_settings_get`, `membership_subscription_list`, `membership_transaction_list` |
| Organizations, Teams & Access | `invite_list`, `object_access_list`, `object_reaction_fetch`, `object_tag_fetch`, `organization_check_domain`, `organization_get`, `organization_get_by_domain`, `organization_list`, `organization_list_by_ids`, `profile_get`, `role_assistant_eligibility`, `role_get`, `role_list`, `role_member_list`, `team_get`, `team_list`, `workspace_get`, `workspace_list` |
| Pages & Website | `page_compare_versions`, `page_get`, `page_get_version`, `page_list`, `page_list_routes`, `page_list_versions`, `page_resolve_route` |
| Projects & Tasks | `project_get`, `project_list`, `task_get`, `task_list` |

## Docs

- Website: https://covanic.com
- Server URL: https://mcp.covanic.com/mcp

Logo is the Covanic logo from the vendor's plugin submission.

## License

MIT
