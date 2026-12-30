# SassyHive

Cursor plugin that connects agents to [SassyHive](https://www.sassyhive.com) through SassyHive's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Get outfit ideas, find clothes by photo, match shoes and accessories, and plan outfits for weddings and trips, with prices and product links.

## Install

Open Cursor Settings -> Plugins, search for **SassyHive**, and click **Install**. Or run:

```
/add-plugin sassyhive
```

## MCP

```json
{
  "mcpServers": {
    "sassyhive": {
      "type": "http",
      "url": "https://mcp.sassyhive.com/mcp"
    }
  }
}
```

SassyHive is a public MCP server. No sign-in required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_looks` | Search women's clothes, shoes, bags, and jewelry by occasion, type, color, fabric, budget, or a description in plain words. |
| `get_look` | Get more about one look, including its colors, fabric, occasions, styling, price, store, and link. |
| `complete_the_look` | Find matching shoes, bags, jewelry, layers, or clothes to wear with one look. |
| `find_similar` | Find looks similar to one look by mood, color, occasion, print, or fabric, or a matching look for two people. |
| `show_looks` | Show selected looks from earlier results together in a chosen order. |
| `find_look_from_photo` | Find clothes, shoes, bags, or jewelry like those in a photo, using a description of the pieces and not the photo itself. |
| `build_outfit` | Put together two or three complete outfits for an occasion, a wish, or one chosen look, each with a match score from 0 to 100. |
| `plan_outfits` | Plan two to six complete outfits for wedding functions, trip days, or a work week without repeating a piece. |
| `rate_outfit` | Score how well 2 to 11 SassyHive looks go together from 0 to 100, with a styling tip. |
| `share_looks` | Create a SassyHive page with selected looks or outfits and return a link that anyone can open without an account. |
| `list_style_options` | List the occasions, clothing types, colors, patterns, fabrics, necklines, and other filters available for searches and outfits. |
| `list_boards` | Browse outfit inspiration boards made by the SassyHive team by words or topic. |
| `get_board` | Get the looks on one SassyHive board, with its link. |
| `todays_drop` | Show the newest looks on SassyHive. |

## Docs

- Website: https://www.sassyhive.com
- MCP server: https://mcp.sassyhive.com/mcp

Logo is the SassyHive logo provided by SassyHive.

## License

MIT
