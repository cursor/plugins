# Taxman by Agentman

Cursor plugin that connects agents to [Taxman by Agentman](https://taxman.agentman.ai) through Taxman by Agentman's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Free, open-source tax prep in your AI assistant. Taxman prepares a U.S. federal return (Form 1040 and schedules) for tax year 2025, a 2026 draft estimate, and state returns for 12 states (beta). The assistant runs the interview; the open-source engine does the math in code (133 benchmark returns, 0 differences); you get filled IRS PDFs to sign and mail. It can also check a return someone else prepared. Public MCP server, no sign-in, 7 read-only tools that take no personal data. Your documents stay in your conversation. No e-file, no upsells.

## Install

Open Cursor Settings -> Plugins, search for **Taxman by Agentman**, and click **Install**. Or run:

```
/add-plugin taxman-by-agentman
```

## MCP

```json
{
  "mcpServers": {
    "taxman-by-agentman": {
      "type": "http",
      "url": "https://taxman.agentman.ai/mcp"
    }
  }
}
```

Taxman by Agentman is a public MCP server. No sign-in required.

## What agents can do

### Prepare a return

| Tool | Description |
| --- | --- |
| `start_tax_return` | Start preparing, checking, or estimating a U.S. federal income tax return, with instructions and the engine's install command. |
| `get_intake_guide` | Get the Taxman interview guide, with what to ask and in what order. |
| `get_questions` | Get the intake questions for one form. |

### Forms and releases

| Tool | Description |
| --- | --- |
| `list_forms` | List every form, schedule, and guide in the Taxman release. |
| `get_form_skill` | Get the instructions for one form or schedule and the files it carries. |
| `get_form_file` | Read one text file from a form's instructions, such as its questions, constants, or calculation code. |
| `get_release_info` | See which Taxman release is served for each tax year. |

## Docs

- Website: https://taxman.agentman.ai
- MCP server: https://taxman.agentman.ai/mcp

Logo is the Taxman by Agentman logo from the vendor's plugin submission.

## License

MIT
