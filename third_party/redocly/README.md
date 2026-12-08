# Redocly

Cursor plugin that connects agents to [Redocly](https://redocly.com) through Redocly's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server, plus Redocly's agent skills.

Redocly makes tools for API descriptions and API docs. Lint, bundle, split, and join OpenAPI, AsyncAPI, and Arazzo descriptions, write custom lint rules, lint Markdown with recheck, set up and write Redocly docs projects, and look up the current Redocly docs while you work.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Redocly**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin redocly` in chat.

In Grok Bot, open **Settings → Plugins** and install **Redocly**.

## MCP

```json
{
  "mcpServers": {
    "redocly": {
      "type": "http",
      "url": "https://redocly.com/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. A read-only `execute` call worked without any sign-in when this plugin was added. Redocly's own plugin also sends two headers that tell Redocly which plugin and version is calling. This plugin leaves them out, since it is not Redocly's package.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Docs | Search and read the current Redocly documentation. `discover` lists the functions in Redocly's docs sandbox, and `execute` runs a short read-only script against them on Redocly's side. |
| Feedback | Send a report about a wrong or incomplete docs page to the Redocly docs team (`submit-feedback`) |

Redocly says the server only reads data, except when it sends a feedback report. The hosted server is the source of truth for tool names and schemas; see [Redocly's MCP server docs](https://redocly.com/docs/realm/customization/mcp-server/redocly-mcp) for the current list.

## Skills

| Skill | What it does |
| --- | --- |
| `redocly` | Set up, write, preview, and publish docs with Redocly, and pick the right Redocly skill |
| `redocly-cli` | Use Redocly CLI to lint, bundle, split, join, preview, and test API descriptions |
| `redocly-lint-rules` | Write configurable or plugin lint rules in `redocly.yaml` |
| `redocly-authoring` | Add and change pages, links, Markdoc tags, navigation, and site settings in a Redocly project |
| `redocly-api-docs` | Add and change API reference docs from OpenAPI, AsyncAPI, GraphQL, or SOAP descriptions |
| `recheck-lint` | Run `redocly recheck` on Markdown you touched and fix what it finds |
| `recheck-config` | Create or tune the `recheck` block and presets in `redocly.yaml` |

The skills are copied unchanged from Redocly's [redocly-plugin](https://github.com/Redocly/redocly-plugin) repo. They are instructions only. Some tell the agent to run Redocly CLI with `npx @redocly/cli`, which downloads the CLI from npm, as part of a task you ask for. The plugin has no hooks and runs nothing on startup.

## Notes

- Redocly receives the tool calls the agent sends, not your conversation. The [Redocly MCP server docs](https://redocly.com/docs/realm/customization/mcp-server/redocly-mcp) and the [Redocly Privacy Notice](https://redocly.com/privacy-notice) describe the data it keeps.
- Revoke access by disconnecting the plugin.

## Docs

- Redocly docs: https://redocly.com/docs
- Vendor plugin: https://github.com/Redocly/redocly-plugin
- Server URL: https://redocly.com/mcp

Logo is Redocly's official mark, `plugins/redocly/assets/logo.png` (128×128) from [Redocly/redocly-plugin](https://github.com/Redocly/redocly-plugin) at `2fe4f76`.

## License

MIT. The skills are © Redocly Inc., under the MIT license.
