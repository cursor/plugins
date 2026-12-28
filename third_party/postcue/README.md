# Postcue

Cursor plugin that connects agents to [Postcue](https://getpostcue.com) through Postcue's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Postcue is a posting reminder for people who run several social accounts. Grok sets up your brands and accounts, schedules posts with their frames and caption, and tells you which account has gone quiet. At the due time the Postcue app on iPhone or Android sends a cue: the frames go to Photos in order, the caption to the clipboard, and the network's app opens. You post it yourself. Postcue never publishes and never asks for social media passwords.

## Install

In Cursor, open **Settings -> Plugins**, search for **Postcue**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin postcue`.

## MCP

```json
{
  "mcpServers": {
    "postcue": {
      "type": "http",
      "url": "https://getpostcue.com/mcp"
    }
  }
}
```

Postcue supports OAuth with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Area | Tools |
| --- | --- |
| Account & Workspaces | `whoami`, `list_workspaces`, `create_workspace`, `add_channel`, `set_weekly_goal` |
| Scheduling & Cues | `list_posts`, `create_post`, `update_post`, `move_posts`, `skip_post`, `cancel_post`, `get_upload_link` |
| History & Tracking | `get_post_history`, `get_rhythm`, `log_post`, `mark_posted` |

## Docs

- Website: https://getpostcue.com
- Support: https://getpostcue.com/support
- MCP server: https://getpostcue.com/mcp

Logo is the Postcue logo from the vendor's plugin submission.

## License

MIT
