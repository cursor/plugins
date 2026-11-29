# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `legalzoom` MCP server pointing at LegalZoom's hosted Streamable HTTP endpoint (`https://www.legalzoom.com/mcp/grok`).
- Auth uses OAuth 2.0 with LegalZoom user login (authorization code + PKCE S256, dynamic client registration at `auth.apigw.legalzoom.com`, sign-in on `www.legalzoom.com/my/login`) — no API key or client ID to configure. LegalZoom's registration endpoint accepts only loopback redirect URIs and rejects `cursor://` and `https://www.cursor.com` callbacks, so `minClientVersions.cursor` is 3.22.0 (the first client that retries registration with the loopback redirect alone).
- Logo: LegalZoom's official app icon (the 512×512 artwork LegalZoom.com, Inc. publishes on the App Store), resized to 256×256.
