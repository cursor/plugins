# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `contextqa` MCP server pointing at ContextQA's hosted Streamable HTTP endpoint (`https://mcp.contextqa.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with ContextQA sign-in in the browser and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own ContextQA account.
- Logo: ContextQA's official site icon, published at https://contextqa.com/favicon.svg.
