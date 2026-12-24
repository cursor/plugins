# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `webex` MCP server pointing at Cisco's hosted Webex Suite endpoint (`https://mcp.webexapis.com/mcp/webex-suite`), with no API key, client ID, or `placement` configured so Cursor discovers OAuth on connect.
- The endpoint, its OAuth metadata, Dynamic Client Registration, and `tools/list` could not be probed from the authoring environment because `mcp.webexapis.com` is blocked by the network allowlist.
- Logo: Webex's official "W" mark (460×460 PNG from the verified `@webex` GitHub organization, `https://github.com/webex`, since the submitted SVG on `amplifyapp.com` was not reachable from the build environment).
