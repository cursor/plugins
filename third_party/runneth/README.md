# Runneth

Cursor plugin that connects agents to [Runneth](https://runneth.com) through Runneth's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Runneth is Motion's creative strategy teammate. Connect it and your assistant hands off any question that depends on your brand's ads, so you get answers from your real results instead of general advice.

Runneth works from what your assistant can't see on its own:
- Your Meta and TikTok ad results, with every ad already watched and tagged
- Your team's earlier conversations and reports in Runneth
- Your Brain: brand voice, rules, and what you've already tested
- Motion's competitor and inspiration library

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Runneth**.
3. Click **Install**, then complete the Motion/Runneth sign-in prompt.

Or run `/add-plugin runneth` in chat.

## MCP

```json
{
  "mcpServers": {
    "runneth": {
      "type": "http",
      "url": "https://mcp.runneth.com",
      "placement": "server"
    }
  }
}
```

Runneth supports OAuth 2.1 with PKCE and dynamic client registration against Motion's authorization server (`projects.motionapp.com/api/auth`), so there is no client ID or API key to configure. Each person signs in with their own Motion/Runneth account.

## What agents can do

| Category | Tool | What it does |
| --- | --- | --- |
| Organization and capabilities | `get_auth_context` | Search authorized organizations by name and select an organization ID |
| Organization and capabilities | `get_capabilities` | Inspect connected apps, API keys, MCP servers, and saved workflows available to Runneth for an organization |
| Conversations and delegation | `ask_runneth` | Send a request to Runneth grounded in the brand's ad results, saved context and rules, inspiration library, and routines |
| Conversations and delegation | `list_conversations` | List Runneth web conversations owned by the signed-in user in an organization |
| Conversations and delegation | `get_conversation` | Read a Runneth conversation's status, reply text, report and file links, and structured outputs |
| Conversations and delegation | `stop_response` | Stop an active response, queued messages, and rendering images in a conversation |
| Files and visualizations | `prepare_upload` | Prepare a file upload for a Runneth conversation and return upload details |
| Files and visualizations | `get_visualization` | Fetch a published visualization document from a conversation for rendering |
| Files and visualizations | `get_visualization_download` | Fetch a signed download link for a standalone HTML version of a published visualization |

## Docs

- Website: https://runneth.com
- Server URL: https://mcp.runneth.com

Logo is the Runneth logo from the vendor's plugin submission.

## License

MIT
