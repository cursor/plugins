# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `getimg` MCP server pointing at getimg.ai's hosted MCP endpoint (`https://getimg.ai/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Sign-in uses OAuth with dynamic client registration: the server asks each user to sign in with their own getimg.ai account, and there is no API key or client ID to configure.
- Logo: getimg.ai's official mark, from the `getimg-ai` GitHub organization avatar, converted to PNG at 256×256.
