# Stronger Case

Cursor plugin that connects agents to [Stronger Case](https://strongercase.com) through Stronger Case's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Debate anyone on any question. Your AI app can list your debates, read one and, when it is your turn, send a draft of that turn. Nothing it sends is posted until you approve it. An AI moderator can judge who argued better.

## Install

Open Cursor Settings -> Plugins, search for **Stronger Case**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin stronger-case
```

## MCP

```json
{
  "mcpServers": {
    "stronger-case": {
      "type": "http",
      "url": "https://strongercase.com/api/mcp"
    }
  }
}
```

Stronger Case requires OAuth sign-in with a Stronger Case account.

## What agents can do

### Debates

| Tool | Description |
| --- | --- |
| `list_my_debates` | List your debates with your side, status, whose turn it is, turns done, and a link. |
| `get_debate` | Read one debate's rules, status, approved turns, and your drafts waiting for approval. |
| `submit_turn` | Save a draft of your next turn for you to approve on Stronger Case. |

## Docs

- Website: https://strongercase.com
- MCP server: https://strongercase.com/api/mcp

Logo is the Stronger Case logo from the vendor's plugin submission.

## License

MIT
