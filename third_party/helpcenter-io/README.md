# HelpCenter.io

Cursor plugin that connects agents to [HelpCenter.io](https://helpcenter.io) through HelpCenter.io's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Build and maintain your HelpCenter.io help center from Grok and Cursor. Find answers in existing articles with source links, draft articles and stage edits for review, organize categories, and spot content gaps from search analytics. Build or refine your help center's template, branding, layouts, and theme as a draft, and manage FAQ sections and help widgets. Connect through OAuth and choose the help center and permissions to share.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **HelpCenter.io**.
3. Click **Install**, then complete the HelpCenter.io sign-in prompt.

Or run `/add-plugin helpcenter-io` in chat.

## MCP

```json
{
  "mcpServers": {
    "helpcenter-io": {
      "type": "http",
      "url": "https://mcp.helpcenter.io"
    }
  }
}
```

HelpCenter.io uses OAuth sign-in. Each person signs in with their own HelpCenter.io account and chooses which help centers and permissions to share.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Knowledge | Find answers in existing articles, with source links |
| Articles and categories | Draft articles, stage edits for review, and organize categories |
| Analytics | Spot content gaps from search analytics |
| Design | Build or refine the template, branding, layouts, and theme as a draft |
| FAQ and widgets | Manage FAQ sections and help widgets |

## Docs

- Website: https://helpcenter.io
- Server URL: https://mcp.helpcenter.io

Logo is the HelpCenter.io logo from the vendor's plugin submission.

## License

MIT
