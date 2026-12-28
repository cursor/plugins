# OpenTracks

Cursor plugin that connects agents to [OpenTracks](https://opentracks.com) through OpenTracks's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search the OpenTracks over 19,000 tracks and 1,200 SFX directly. Describe your project, the mood you're after, or the sound you need. For example, ask for three calm piano tracks for a product video or a short SFX for a game menu.

OpenTracks (formerly DOVA-SYNDROME) offers human-made background music and sound effects for YouTube videos, VTuber streams, games, and other creative projects. The audio is free to use in personal and commercial projects, including monetized videos, under the OpenTracks Audio License.

A paid OpenTracks membership is required to use this plugin.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **OpenTracks**.
3. Click **Install**, then complete the OpenTracks sign-in prompt.

Or run `/add-plugin opentracks` in chat.

## MCP

```json
{
  "mcpServers": {
    "opentracks": {
      "type": "http",
      "url": "https://opentracks.com/mcp"
    }
  }
}
```

Auth is OAuth through OpenTracks sign-in at `opentracks.com`. OpenTracks supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own OpenTracks account.

## What agents can do

| Category | Tools |
| --- | --- |
| Search | `search` (find background music tracks and sound effects), `list_bgm_tags` (list the tags used to browse background music) |
| Listen and download | `play` (get a signed preview URL for a track), `download` (get a signed download URL for a track) |

## Docs

- Website: https://opentracks.com
- Server URL: https://opentracks.com/mcp

Logo is the OpenTracks logo from the vendor's plugin submission.

## License

MIT
