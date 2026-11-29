# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `uprock` MCP server pointing at UpRock's hosted Streamable HTTP endpoint (`https://mcp.uprock.ai/mcp`).
- Auth uses an UpRock API key supplied by the user as an `Authorization: Bearer` header (`${UPROCK_API_KEY}`). The server lists its tools without a key but every tool call needs one.
- Logo: UpRock's official hexagon mark, the 512×512 icon published on uprock.ai, resized to 256×256.
