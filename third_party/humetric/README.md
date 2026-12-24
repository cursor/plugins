# HuMetric

Cursor plugin that connects agents to [HuMetric](https://humetric.net) through HuMetric's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

HuMetric connects opted-in professionals with recruiters, starting with semiconductor and tech talent in Taiwan. One MCP server serves both sides, and after OAuth sign-in each account only gets the tools it is allowed to use. Recruiters can search by role, skills, company and location, review structured profiles, manage saved roles and shortlists, and explore their network. Professionals can create and update their profile, see who it reached, and control how it is shared.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **HuMetric**.
3. Click **Install**, then complete the HuMetric sign-in prompt.

Or run `/add-plugin humetric` in chat.

## MCP

```json
{
  "mcpServers": {
    "humetric": {
      "type": "http",
      "url": "https://humetric.net/api/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through HuMetric sign-in at `humetric.net`. HuMetric supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own HuMetric account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `search`, `fetch`, `create_my_profile`, `get_my_profile`, `get_my_profile_insights`, `get_my_profile_feedback`, `request_my_profile_feedback`, `update_my_profile`, `list_my_profile_history`, `restore_my_profile`, `set_my_contact`, `set_my_profile_sharing`, `list_workspaces`, `list_shortlists`, `get_shortlist`, `save_shortlist`, `list_searches`, `get_search`, `list_saved_people`, `save_person`, `move_saved_person`, `remove_saved_person` |

## Docs

- Website: https://humetric.net
- Server URL: https://humetric.net/api/mcp

Logo is the HuMetric logo from the vendor's plugin submission.

## License

MIT
