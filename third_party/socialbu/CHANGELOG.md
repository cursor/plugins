# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `socialbu` MCP server pointing at SocialBu's hosted Streamable HTTP endpoint (`https://socialbu.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth 2.0 with SocialBu sign-in (authorization code + PKCE S256, refresh tokens, Dynamic Client Registration at `https://socialbu.com/oauth/register`) — no API key or client ID to configure. Registration accepts `https://www.cursor.com/agents/mcp/oauth/callback` and loopback redirects and rejects the custom-scheme `cursor://` redirect, which is why the server declares `"placement": "server"`.
- Logo: SocialBu's official 512×512 app icon from [socialbu/socialbu-agent](https://github.com/socialbu/socialbu-agent/blob/c33e94d6f6941a469d026284cbe99f1330440011/assets/icon.png), resized to 256×256.
