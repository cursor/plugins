# GameFeelings

Cursor plugin that connects agents to [GameFeelings](https://www.gamefeelings.net) through GameFeelings' official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

GameFeelings is a library of real game UI and gameplay clips from shipped games: shops, battle passes, results screens, HUDs, onboarding and more. Agents search it, look at the actual frames, and work from the user's saves, collections and notes before they build a game's UI.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **GameFeelings**.
3. Click **Install**, then sign in when Cursor asks. Your browser opens GameFeelings and you click **Allow**.

Or run `/add-plugin gamefeelings` in chat.

## MCP

```json
{
  "mcpServers": {
    "gamefeelings": {
      "type": "http",
      "url": "https://gamefeelings.web.app/mcp"
    }
  }
}
```

OAuth with the user's GameFeelings account (free plan). The server answers an unauthenticated request with `401` and protected-resource metadata, and supports dynamic client registration, so there is no API key or client ID to configure. Usage on the free plan resets every 5 hours.

## What agents can do

| Category | Capabilities |
| --- | --- |
| References | Search clips by words, game, platform, UI tag, art style, theme, vibe or color; list every game in the library |
| Frames | Get a clip's frames or frame sheet as images, or an implementation brief built from several clips |
| Your library | Read and add to the user's saves, collections and timestamped notes |
| Skills and assets | Load saved skills (such as guides for shipping to Discord, Poki and CrazyGames) and shared UI kits, icons and audio |
| Web games | Deploy a web game to a private or shareable link |

The hosted runtime is the source of truth for tool names and schemas. Call `list_games` as a read-only smoke test after connecting.

## Notes

- Reads cover public clips and skills plus the user's own saves, collections and notes. Writes only touch the user's notes, saves and the web games they deploy.
- Users can disconnect the app at any time in GameFeelings settings.

## Docs

- GameFeelings MCP: https://github.com/prestonattebery/gamefeelings#readme
- Server URL: https://gamefeelings.web.app/mcp
- Privacy: https://www.gamefeelings.net/privacy · Terms: https://www.gamefeelings.net/terms · Support: https://www.gamefeelings.net/support

Logo is the GameFeelings mark, from the GameFeelings site.

## License

MIT
