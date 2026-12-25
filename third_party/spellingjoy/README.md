# SpellingJoy

Cursor plugin that connects agents to [SpellingJoy](https://spellingjoy.com) through SpellingJoy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Spelling practice and printable pages from any word list, for K-6 teachers and parents. Makes crosswords, spelling tests and flash cards with answer keys, and a practice link that opens on any device.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **SpellingJoy**.
3. Click **Install**.

Or run `/add-plugin spellingjoy` in chat.

## MCP

```json
{
  "mcpServers": {
    "spellingjoy": {
      "type": "http",
      "url": "https://mcp.spellingjoy.com/mcp"
    }
  }
}
```

SpellingJoy is a public read-only MCP server with no sign-in, client ID, or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `find_spelling_words` | Find SpellingJoy word lists by sound or spelling pattern (for example "short a", "sh", "silent e", or "prefixes"), or by grade and week. |
| `make_spelling_pages` | Turn a list of words into a printable PDF with a crossword, spelling test, flash cards, look cover write, unscramble, and matching, with answer keys. |
| `make_practice_link` | Turn a list of words into a practice link where a child hears each word and spells it. It opens on any device, with no account and no name asked. |
| `show_spelling_words` | Show a list of spelling words as 3D letters the user can tap, hear, and build, with pages to print and a button that gives the words to a class. |
| `sort_spelling_tests` | Sort the mistakes from spelling tests by why they happened: letters in the wrong order, sounds right but looks wrong, or a sound missing or changed. |

## Docs

- Website: https://spellingjoy.com
- Server URL: https://mcp.spellingjoy.com/mcp

Logo is the SpellingJoy logo from the vendor's plugin submission.

## License

MIT
