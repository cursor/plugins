# Daydream

Cursor plugin that connects agents to [Daydream](https://daydream.live) through Daydream's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Describe a song and Daydream makes it: an original instrumental, up to two minutes, in the genre, mood, tempo and key you ask for, or a seamless loop for a game level. Every song comes as five stems (drums, bass, guitar, keys, other) that add up to the mix exactly, so one part can be made again with the other four unchanged, and undone. Download the mix as MP3 or WAV and the stems as FLAC. Royalty-free, for commercial games and videos. Sign in with a Daydream account (OAuth); free accounts get 5 songs a month.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Daydream**.
3. Click **Install**, then complete the Daydream sign-in prompt.

Or run `/add-plugin daydream` in chat.

## MCP

```json
{
  "mcpServers": {
    "daydream": {
      "type": "http",
      "url": "https://gen.daydream.live/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Daydream sign-in at `gen.daydream.live`. Daydream supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Daydream account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `create_song`, `get_song`, `redo_stem`, `undo_stem`, `list_songs`, `get_songs_left`, `score_video`, `plan_song` |

## Docs

- Website: https://daydream.live
- Server URL: https://gen.daydream.live/mcp

Logo is the Daydream logo from the vendor's plugin submission.

## License

MIT
