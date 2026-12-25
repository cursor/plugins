# brightturn

Cursor plugin that connects agents to [brightturn](https://brightturn.app/assistants) through brightturn's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

BrightTurn keeps your job search in one place: what you want from your work, the roles that fit, the ones you passed on and why, and every application with its follow-up date. Connect it to search the web for roles without seeing the same one twice, save or pass on them, and record what you applied to. You choose what it can see and change. It can't delete your roles or applications, change your resumes, or send anything in your name. No paid plan is needed.

## Install

In Cursor, open **Settings -> Plugins**, search for **brightturn**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin brightturn
```

## MCP

```json
{
  "mcpServers": {
    "brightturn": {
      "type": "http",
      "url": "https://brightturn.app/mcp"
    }
  }
}
```

brightturn supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own BrightTurn account.

## What agents can do

### Roles & Discovery

| Tool | Description |
| --- | --- |
| `check_roles` | Check roles against the ones you have already seen |
| `get_matches` | Get roles that match what you want from your work |
| `get_roles` | List the roles in your job search |
| `get_role` | Get the details of one role |
| `show_roles` | Show roles in the conversation |
| `save_role` | Save a role to your job search |
| `pass_on_role` | Pass on a role and record why |

### Applications & Notes

| Tool | Description |
| --- | --- |
| `get_applications` | List your applications and their follow-up dates |
| `mark_applied` | Record that you applied to a role |
| `update_application` | Update the details of an application |
| `add_note` | Add a note to your job search |
| `save_draft` | Save a draft for you to review |

### Companies & Preferences

| Tool | Description |
| --- | --- |
| `get_companies` | List the companies in your job search |
| `follow_company` | Follow a company |
| `mute_company` | Mute a company |
| `save_company_research` | Save research about a company |
| `get_preferences` | Read what you want from your work |
| `suggest_preference` | Suggest a change to your preferences |

## Docs

- Website: https://brightturn.app/assistants
- MCP Server URL: https://brightturn.app/mcp

Logo is the brightturn logo from the vendor's plugin submission.

## License

MIT
