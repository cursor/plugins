# DeskDrills

Cursor plugin that connects agents to [DeskDrills](https://deskdrills.com) through DeskDrills's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Practice spreadsheet formulas in a live sheet inside the chat. Ask for a lesson, type your own formulas in Excel, Google Sheets, LibreOffice Calc or Apple Numbers style, and get each cell checked, with a note on what to fix and never the answer. No account or sign-in. Independent practice by DeskDrills; not affiliated with Microsoft, Google or Apple.

## Install

Open Cursor Settings -> Plugins, search for **DeskDrills**, and click **Install**. Or run:

```
/add-plugin deskdrills
```

## MCP

```json
{
  "mcpServers": {
    "deskdrills": {
      "type": "http",
      "url": "https://mcp.deskdrills.com/mcp"
    }
  }
}
```

DeskDrills is a public MCP server. No sign-in required.

## What agents can do

### Lessons

| Tool | Description |
| --- | --- |
| `list_lessons` | List the spreadsheet lessons available, with the goal of each and the apps it can be practiced in. |
| `open_lesson` | Open a practice lesson in the chosen app, with the task, the starting cells, and the cells to fill. |
| `check_answer` | Check the cells you typed and see what to fix in each wrong one, without the answer. |

## Docs

- Website: https://deskdrills.com
- MCP server: https://mcp.deskdrills.com/mcp

Logo is the DeskDrills logo from the vendor's plugin submission.

## License

MIT
