# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `quantum-metric` MCP server pointing at Quantum Metric's hosted Streamable HTTP endpoint (`https://api.quantummetric.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Quantum Metric sign-in and dynamic client registration, so there is no API key or client ID to configure. Each user signs in with their own Quantum Metric account.
- Logo: the official logo published in Quantum Metric's `quantummetric/qm-plugin-cursor` repository on GitHub (`logo.png`).
