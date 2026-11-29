# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `snaplii` MCP server pointing at Snaplii's hosted Streamable HTTP endpoint (`https://aipayment.snaplii.com/mcp`), the remote form of the Agent-to-Merchant Payments server Snaplii publishes in [Snaplii-Inc/agent-to-merchant-payments](https://github.com/Snaplii-Inc/agent-to-merchant-payments). The upstream `cursor-plugin/` folder in that repo is a different, local plugin (`uvx snaplii-mcp` over stdio with a `SNAPLII_API_KEY` variable); this plugin uses the hosted server instead, so there is nothing to install and no key to type into Cursor.
- Auth is OAuth 2.1 with PKCE (S256) against Snaplii's authorization server at `aipayment.snaplii.com` (scopes `snaplii` and `offline_access`, public client, Client ID Metadata Documents supported). On the consent page the user pastes an API key created in the Snaplii app; the key's scope and spending limit bound the connection. Registration and authorization accept only loopback redirect URIs (`localhost` / `127.0.0.1`) for Cursor and reject `cursor://` and the `https://www.cursor.com/...` callbacks, so `minClientVersions.cursor` is `3.22.0` (the first client that retries registration with the loopback redirect alone), the server is not marked `"placement": "server"`, and Cursor Cloud Agents and Cursor on the web cannot sign in.
- Logo: the 1024×1024 `logo.png` Snaplii ships in its own `cursor-plugin/assets/`, resized to 256×256.
