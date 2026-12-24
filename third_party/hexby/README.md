# Hexby

Cursor plugin that connects agents to [Hexby](https://hexby.ai) through Hexby's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Describe an app, page, or component, and Hexby turns your ideas into interactive designs you can explore and refine. Annotate elements, explore design variations, or transform screenshots into designs. Share a link or invite teammates to review with before-and-after comparisons. Once approved, use Handoff to Devs to create a GitHub pull request.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Hexby**.
3. Click **Install**, then complete the Hexby sign-in prompt.

Or run `/add-plugin hexby` in chat.

## MCP

```json
{
  "mcpServers": {
    "hexby": {
      "type": "http",
      "url": "https://mcp.hexby.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Hexby sign-in at `api.hexby.ai`. Hexby supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Hexby account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `whoami`, `sign_out` |
| Designs | `open_hexby`, `start_idea`, `save_screens`, `list_ideas`, `get_idea`, `explore_directions`, `choose_direction`, `design_edit` |
| Sharing and review | `share_link`, `invite_people`, `prepare_review`, `send_for_review`, `add_note`, `resolve_note`, `change_note`, `review_comment` |
| Developer handoff | `get_handoff`, `hand_off_to_developers` |

## Docs

- Website: https://hexby.ai
- Server URL: https://mcp.hexby.ai/mcp

Logo is the Hexby logo from the vendor's plugin submission.

## License

MIT
