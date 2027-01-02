# Robots.sarl

Cursor plugin that connects agents to [Robots.sarl](https://robots.sarl) through Robots.sarl's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search, compare and explore humanoid robots from around the world. Robots.sarl provides manufacturer details, specifications, prices, store offers, rankings and news in 15 languages through a public, read-only MCP server.

## Install

Open Cursor Settings -> Plugins, search for **Robots.sarl**, and click **Install**. Or run:

```
/add-plugin robots-sarl
```

## MCP

```json
{
  "mcpServers": {
    "robots-sarl": {
      "type": "http",
      "url": "https://robots.sarl/mcp"
    }
  }
}
```

Robots.sarl is a public MCP server. No sign-in required.

## What agents can do

### Robots

| Tool | Description |
| --- | --- |
| `search_robots` | Search and filter humanoid robots, or get options for a use or budget. |
| `get_robot` | Get one robot's specifications, images, videos, factory price in USD, and store offers. |
| `compare_robots` | Compare two or three humanoid robots. |
| `get_robot_offers` | See where to buy one humanoid robot, with store prices and offers. |

### Manufacturers

| Tool | Description |
| --- | --- |
| `list_manufacturers` | List humanoid robot manufacturers and how many models each has. |
| `get_manufacturer` | View one manufacturer and its models. |

### News and rankings

| Tool | Description |
| --- | --- |
| `list_news` | Get the latest humanoid robot news. |
| `list_rankings` | View humanoid robot rankings. |

### Interface

| Tool | Description |
| --- | --- |
| `open_robots_app` | Show the Robots.sarl catalog, offers, spec sheets, comparisons, manufacturers, news, or rankings in the conversation. |

## Docs

- Website: https://robots.sarl
- MCP server: https://robots.sarl/mcp

Logo is the Robots.sarl logo from the vendor's plugin submission.

## License

MIT
