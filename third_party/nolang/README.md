# NoLang

Cursor plugin that connects agents to [NoLang](https://no-lang.com/en/feature/nolang-skill) through NoLang's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make narrated videos by asking in chat. The bot writes the script and the screens, and NoLang turns them into a video with narration, visuals and music, then returns a link you can watch while it is still being made. You can fix a finished video in words, get the MP4, and pick voices, music and fonts. Sign in with your NoLang account (OAuth, no API key).

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **NoLang**.
3. Click **Install**, then complete the NoLang sign-in prompt.

Or run `/add-plugin nolang` in chat.

## MCP

```json
{
  "mcpServers": {
    "nolang": {
      "type": "http",
      "url": "https://api.no-lang.com/agent/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through NoLang sign-in at `no-lang.com`. NoLang supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NoLang account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account and templates | `nolang_account`, `nolang_templates`, `nolang_character_list`, `nolang_character_inspect` |
| Video generation and editing | `nolang_make_video`, `nolang_edit_video`, `nolang_video_status`, `nolang_video_cancel`, `nolang_transcribe` |
| Drafts | `nolang_draft_docs`, `nolang_draft_check`, `nolang_draft_pull`, `nolang_draft_continue`, `nolang_draft_submit` |
| Assets | `nolang_assets_search`, `nolang_assets_inspect`, `nolang_assets_upload_start`, `nolang_assets_upload_status`, `nolang_assets_upload_finish` |

## Docs

- Website: https://no-lang.com/en/feature/nolang-skill
- Server URL: https://api.no-lang.com/agent/mcp

Logo is the NoLang logo from the vendor's plugin submission.

## License

MIT
