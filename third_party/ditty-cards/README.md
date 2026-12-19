# Ditty Cards

Cursor plugin that connects agents to [Ditty Cards](https://ditty.studio) through Ditty Cards's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find the right animated e-card from Ditty (ditty.studio), and the right words to go with it. Say who it's for and the occasion, and it shows matching cards as previews: a 3D character dancing to a song, some singing along. Pick one, get help writing a short message, and get a private link with the card, names and message already filled in. Free to use, no account needed, and nothing is bought or sent from the chat.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Ditty Cards** and click Install.

Or run `/add-plugin ditty-cards`.

## MCP

```json
{
  "mcpServers": {
    "ditty-cards": {
      "type": "http",
      "url": "https://ditty.studio/mcp"
    }
  }
}
```

Ditty Cards's tools are public and read-only, so there is no sign-in, client ID or API key to configure.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Cards | Search the Ditty card shop and get ideas for cards with your own pet. | `find_cards`, `pet_card_ideas` |
| Messages | Get tips for writing a card message for an occasion. | `message_tips` |
| Links | Make the ditty.studio link for a card with names and message filled in. | `make_card_link` |

## Docs

- Website: https://ditty.studio
- Server URL: https://ditty.studio/mcp

Logo is the Ditty Cards logo from the vendor's plugin submission.

## License

MIT
