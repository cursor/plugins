# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `assemblyai` MCP server pointing at AssemblyAI's hosted Streamable HTTP endpoint (`https://mcp.assemblyai.com/mcp`), with no API key, client ID, or `placement` configured. Cursor discovers the server's auth when the plugin connects.
- Auth, per AssemblyAI's docs and the server's published source: OAuth sign-in with AssemblyAI (Dynamic Client Registration and PKCE S256 against `auth.assemblyai.com`, scopes `aai:api` and `offline_access`). The server also accepts an AssemblyAI API key as a Bearer token. The endpoint and its OAuth metadata could not be probed live while this plugin was written, because the authoring environment's network allowlist blocks assemblyai.com.
- Tools documented from AssemblyAI's server source and docs: `submit_transcript`, `get_transcript`, `understand_transcript`, `summarize_transcript`, `delete_transcript`, plus the optional `create_upload_url` and `create_speech`.
- Logo: AssemblyAI's approved square logo from the AssemblyAI/assemblyai-mcp repository, downscaled from 2048×2048 to 256×256.
