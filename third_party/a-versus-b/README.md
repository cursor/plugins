# A Versus B

Cursor plugin that connects agents to [A Versus B](https://www.aversusb.net) through A Versus B's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

A Versus B publishes side-by-side comparisons of products, services and software. This read-only connector lets your assistant look them up in the chat: compare two things and get the short answer, the verdict and the main differences; list alternatives to a product; get the best picks in a category; or search every comparison. Each answer links to the full page. No account or sign-in, and no ads or paid placements in the answers.

## Install

In Cursor, open **Settings -> Plugins**, search for **A Versus B**, and click **Install**. No sign-in is required.

Or run `/add-plugin a-versus-b` in agent chat.

## MCP

```json
{
  "mcpServers": {
    "a-versus-b": {
      "type": "http",
      "url": "https://www.aversusb.net/api/mcp"
    }
  }
}
```

A Versus B requires no sign-in, client ID, or API key. All tools are public and read-only.

## What agents can do

| Tool | Description |
| --- | --- |
| `compare` | Look up A Versus B's editorial comparison of two products, services, places or other things (for example HBO Max vs Netflix). Returns the short answer, the verdict, the main differences and a link to the full comparison page. If there is no page for that pair, returns the closest comparisons that exist. |
| `get_verdict` | Get the verdict and short answer of one A Versus B comparison page, from the page's aversusb.net URL or its slug, the last part of that URL (for example "hbo-max-vs-netflix"). |
| `list_alternatives` | List the alternatives to a product or service that A Versus B has compared it against (for example alternatives to Notion), each with a link to its comparison page. |
| `best_in_category` | Get A Versus B's ranked best-of list for a topic (for example "password managers" or "cloud platforms"), with a link to the full guide. If there is no guide for the topic, returns related comparisons. |
| `search_comparisons` | Search A Versus B's comparison pages by keyword (for example "iPhone" or "VPN"). Returns page titles, slugs and links. |

## Docs

- Website: https://www.aversusb.net
- MCP server URL: `https://www.aversusb.net/api/mcp`

Logo is the A Versus B logo from the vendor's plugin submission.

## License

MIT
