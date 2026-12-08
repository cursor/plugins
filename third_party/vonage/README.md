# Vonage

Cursor plugin that connects agents to the [Vonage](https://developer.vonage.com) Documentation MCP server, Vonage's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server for its developer docs.

Vonage is a cloud communications platform with APIs for SMS, voice, video, messaging, and verification. Search the Vonage developer docs and get API references, SDK details, code samples, tutorials, and troubleshooting help.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Vonage**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin vonage` in chat.

In Grok Bot, open **Settings → Plugins** and install **Vonage**.

## MCP

```json
{
  "mcpServers": {
    "vonage": {
      "type": "http",
      "url": "https://documentation-mcp.vonage.dev/mcp",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only, with no API key or client ID. When this plugin was added, the server answered a read-only `vonage_docs_search` call without any sign-in. If Vonage adds sign-in later, Cursor or Grok Bot prompts for it when the plugin connects.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Docs search | Search Vonage guides, tutorials, and API references (`vonage_docs_search`) |
| Code samples | Generate code snippets for Vonage APIs in languages such as Node.js, Python, and PHP (`vonage_code_generator`) |
| API reference | Read endpoint parameters and response schemas (`vonage_api_reference`) |
| SDKs | Get install steps, features, and versions for Vonage SDKs (`vonage_sdk_info`) |
| Troubleshooting | Explain error codes and suggest fixes (`vonage_troubleshooter`) |
| Tutorials | Find tutorials and posts from the Vonage Developer blog (`vonage_tutorial_finder`) |
| Use cases | Explore use cases and customer stories (`vonage_use_case_examples`) |

Vonage documents these 7 tools. The hosted server is the source of truth for tool names and schemas; see [Vonage's server README](https://github.com/Vonage/vonage-mcp-server-documentation) for the current list.

## Notes

- This server reads public documentation only. It does not use your Vonage account, send messages, or need Vonage API credentials.
- Check generated code before you run it, and keep your Vonage API keys out of the chat.
- Revoke access by disconnecting the plugin.

## Docs

- Vonage developer docs: https://developer.vonage.com
- Server README: https://github.com/Vonage/vonage-mcp-server-documentation
- Server URL: https://documentation-mcp.vonage.dev/mcp

Logo is Vonage's official mark, from the `Vonage` GitHub organization, resized to 256×256.

## License

MIT
