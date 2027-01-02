# SeePM

Cursor plugin that connects agents to [SeePM](https://www.seepm.app) through SeePM's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Read and change your ads on Google, Meta, TikTok, LinkedIn and 8 more ads platforms from chat, plus Analytics, Tag Manager and Search Console. You decide, agents execute, as one mind.

## Install

Open Cursor Settings -> Plugins, search for **SeePM**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin seepm`.

## MCP

```json
{
  "mcpServers": {
    "seepm": {
      "type": "http",
      "url": "https://www.seepm.app/api/mcp"
    }
  }
}
```

SeePM supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own SeePM account.

## What agents can do

### Clients & Accounts

| Tool | Description |
| --- | --- |
| `get_my_profile` | Get the signed-in user profile. |
| `save_my_profile` | Update the signed-in user profile. |
| `list_clients` | List SeePM clients. |
| `get_client_card` | Get a client profile card and linked ad accounts. |
| `create_client` | Create a new client. |
| `update_client` | Update an existing client. |
| `list_accounts` | List connected ad accounts. |
| `discover_accounts` | Discover available ad accounts. |
| `connect_platform` | Connect an advertising platform. |
| `link_ad_account` | Link an ad account to a client. |

### Ad Platform Read & Approved Changes

| Tool | Description |
| --- | --- |
| `list_platform_tools` | List available tools for connected ad platforms. |
| `list_seepm_actions` | List available SeePM actions. |
| `read_platform_data` | Read data from a connected ad platform. |
| `run_seepm_read` | Run a read operation in SeePM. |
| `show_change_preview` | Preview a proposed ad platform change before approval. |
| `change_platform` | Propose or apply an approved ad platform change. |
| `run_seepm_change` | Run an approved change action in SeePM. |
| `get_budget_alerts` | Get configured budget alerts. |
| `set_budget_alert` | Configure a budget alert. |

### Brain, Uploads & Support

| Tool | Description |
| --- | --- |
| `build_brain` | Build a client knowledge brain. |
| `refresh_brain_from_accounts` | Refresh brain context from connected accounts. |
| `brain_read` | Read from the client brain. |
| `brain_search` | Search the client brain. |
| `brain_write` | Write to the client brain. |
| `brain_proposals` | List brain proposals. |
| `brain_review` | Review brain proposals. |
| `run_persona_search` | Run a persona search. |
| `create_upload_link` | Create a file upload link. |
| `finish_upload` | Complete an upload. |
| `report_issue` | Report an issue to SeePM. |

## Docs

- Website: https://www.seepm.app
- MCP server: `https://www.seepm.app/api/mcp`

Logo is the SeePM logo from the vendor's plugin submission.

## License

MIT
