# TypeSpine

Cursor plugin that connects agents to [TypeSpine](https://typespine.com/) through TypeSpine's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Help indie authors calculate print and ebook dimensions for Amazon KDP and IngramSpark, check manuscript readiness, and export EPUB 3 books.

## Install

Open Cursor Settings -> Plugins, search for **TypeSpine**, and click **Install**. Or run:

```
/add-plugin typespine
```

## MCP

```json
{
  "mcpServers": {
    "typespine": {
      "type": "http",
      "url": "https://mcp.typespine.com/mcp"
    }
  }
}
```

TypeSpine works without sign-in. The server also supports OAuth sign-in.

## What agents can do

| Tool | Description |
| --- | --- |
| `calculate_book_specs` | Calculate trim size, margins, spine width, spine-text eligibility, and full cover wrap dimensions for KDP or IngramSpark from a word or page count. |
| `check_manuscript_readiness` | Check a Markdown or plain-text manuscript for word count, chapters, estimated page count, KDP and IngramSpark page limits, unclosed formatting, and footnotes. |
| `list_themes_and_trims` | List TypeSpine's interior themes, standard trim presets, and supported Amazon KDP and IngramSpark paper stocks. |
| `verify_license` | Verify a connected TypeSpine Pro account or license key and return its status without showing the full key. |
| `export_epub` | Convert a Markdown manuscript into an EPUB 3 book, which requires a TypeSpine Pro license. |
| `generate_cover_template` | Generate a full-wrap paperback cover guide as an SVG with bleed, trim, spine fold, safe area, and barcode zone, which requires a TypeSpine Pro license. |

## Docs

- Website: https://typespine.com/
- MCP server: https://mcp.typespine.com/mcp

Logo is the TypeSpine logo provided by TypeSpine.

## License

MIT
