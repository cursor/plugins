# Judaro

Cursor plugin that connects agents to [Judaro](https://judaro.com) through Judaro's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Israeli law for lawyers. Judaro gives your assistant legal skills, playbooks, legislation guides and case-law indexes, so it can draft clauses, run checklists and analyze disputes under Israeli law. Read-only. Most source material is in Hebrew. Requires a Judaro account with active access. Not legal advice.

## Install

Open Cursor Settings -> Plugins, search for **Judaro**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin judaro
```

## MCP

```json
{
  "mcpServers": {
    "judaro": {
      "type": "http",
      "url": "https://mcp.judaro.com/mcp"
    }
  }
}
```

Judaro requires OAuth sign-in with a Judaro account. The server supports dynamic client registration, so there is no client ID or API key to configure.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_skills` | Browse the legal skills available to the user. |
| `list_domains` | List the legal domains available to the user. |
| `get_skill` | Load a legal skill. |
| `list_resources` | List the resources in a legal domain. |
| `get_playbook` | Get a playbook from a legal domain. |
| `get_knowledge` | Get a knowledge document from a legal domain. |
| `get_reference` | Get a reference document from a legal domain. |
| `download_file` | Get a download link for a supporting file, such as a document template. |

## Docs

- Website: https://judaro.com
- MCP server: https://mcp.judaro.com/mcp

Logo is the Judaro logo provided by Judaro.

## License

MIT
