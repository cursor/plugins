# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `capital-one-shopping` MCP server pointing at Capital One Shopping's hosted endpoint (`https://connector.capitaloneshopping.com/mcp`), with no API key, client ID, or `placement` configured. Cursor discovers the server's OAuth configuration when the plugin connects.
- The endpoint, its OAuth metadata, Dynamic Client Registration, and `tools/list` could not be probed from the authoring environment because `connector.capitaloneshopping.com` is blocked by the network allowlist.
- Logo: Capital One Shopping's official "S" mark (the 180×180 icon published for `capitaloneshopping.com`, fetched via Google's favicon service because `cdn.capitaloneshopping.com` was not reachable from the build environment).
