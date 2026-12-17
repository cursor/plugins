# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 (initial release)

- Added the `synter` MCP server pointing at Synter's hosted read-only endpoint (`https://mcp.synterai.com/mcp/directory`).
- Every tool on the endpoint is marked read-only, with the `tools:read` scope only.
- Auth uses OAuth with Synter sign-in and dynamic client registration. No API key or client ID to configure.
- Logo: the Synter logo from Synter's plugin repository.
