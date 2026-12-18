# Flinger

Cursor plugin that connects agents to [Flinger](https://flinger.ai) through Flinger's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Your AI builds it. Flinger runs it. Put your website or web app your AI assistant just built online, without leaving the conversation. Ask your assistant to publish your project and Flinger uploads it and returns a live web address. It also checks status and usage, updates apps in place, downloads the latest deployed code, and offers a design guide and review. No signup is needed to try it, and secrets like .env files are never uploaded.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **Flinger** and click Install.
3. Complete the Flinger sign-in prompt.

Or run `/add-plugin flinger`.

## MCP

```json
{
  "mcpServers": {
    "flinger": {
      "type": "http",
      "url": "https://mcp.flinger.ai/mcp"
    }
  }
}
```

Flinger uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Flinger account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Deploy | Publish a website or web app and get a live web address, or update an app in place | `deploy` |
| Apps | List apps, check an app's status and usage, download the latest deployed code, and delete an app after confirming its name | `list_apps`, `status`, `download`, `delete_app` |
| Design | Read the design guide, preview a design and review a deployed app's design | `design_guide`, `design_preview`, `design_review` |
| Account | Read the plan and app limits for the signed-in account | `account` |

## Docs

- Website: https://flinger.ai
- Server URL: https://mcp.flinger.ai/mcp

Logo is the Flinger logo from the vendor's plugin submission.

## License

MIT
