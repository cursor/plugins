# Nene Media

Cursor plugin that connects agents to [Nene Media](https://nene.video/claude-motion) through Nene Media's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

No-auth, read-only remote MCP server for 60fps HTML motion snippets, SaaS launch storyboards, VIDEO.md remakes, and free $0 preview images (3/hr per IP). Optional watermark-free exports use one-time credits from $9.90 (no subscription).

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Nene Media**.
3. Click **Install**.

Or run `/add-plugin nene-media` in chat.

## MCP

```json
{
  "mcpServers": {
    "nene-media": {
      "type": "http",
      "url": "https://mcp.nene.video/mcp"
    }
  }
}
```

Nene Media's hosted MCP server is publicly accessible over HTTPS with no sign-in or API key required for its read-only tools.

## What agents can do

| Tool | Description |
| --- | --- |
| `generate_free_preview_image` | Generate a free $0 instant AI preview image right inside Claude, ChatGPT, or Cursor (rate-limited 3/hr per IP) and return a 1-click link to animate it into AI video (Kling 4.0, Seedance 2.5, MiniMax H3, Omni 1.2, Veo 3.1) on NENE Video. |
| `preview_motion_storyboard` | Plan a 4-6 shot 60fps SaaS launch, AI video (Kling 4.0 / Seedance 2.5 / MiniMax H3 / Omni 1.2), or explainer storyboard (timecodes, camera beats, captions, transitions) grounded in a product URL or script brief, auto-reading `<meta name="theme-color">` with a prefilled link to render on NENE Video. |
| `generate_motion_snippet` | Generate a self-contained 60fps HTML/CSS/JS motion-graphics code snippet (counter, flowchart, chart, ui_demo, logo, or kinetic_text) right inside Claude, ChatGPT, or Cursor with headline, subheadline, and brand color, plus a link to export watermark-free MP4 on NENE Video. |
| `list_nene_templates` | List all NENE Video AI video models (Kling 4.0 Flash, Seedance 2.5, MiniMax H3, Gemini Omni 1.2 Flash, Veo 3.1, Grok Imagine 1.5), 60fps motion-graphics studios, free preview frames (T1 1/day + 0-credit Quick Edit), and pay-as-you-go $9.90-$999 one-time packs (No subscription · Credits never expire). |
| `remake_from_videomd` | Parse a local rea-video VIDEO.md breakdown or shotlist timeline into a 3-track NENE Video one-click remake plan (0-compute read-only): (1) free keyframe preview shots via NENE preview frame, (2) self-contained 60fps HTML/CSS motion-graphics snippets for UI/typography/chart shots, and (3) prefilled multi-model NENE Video deep links (No subscription · Pay-as-you-go from $9.90 · Credits never expire). |

## Docs

- Website: https://nene.video/claude-motion
- Server URL: https://mcp.nene.video/mcp

Logo is the Nene Media logo from the vendor's plugin submission.

## License

MIT
