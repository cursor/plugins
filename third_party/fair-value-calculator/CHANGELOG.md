# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 - initial release

- Added the `fair-value-calculator` MCP server pointing at Fair Value Calculator's hosted Streamable HTTP endpoint (`https://www.fairvalue-calculator.com/mcp`), with `"placement": "server"` so Grok Bot dials it through the hosted MCP path.
- Auth uses OAuth with Fair Value Calculator sign-in and dynamic client registration, so there is no API key or client ID to configure. A free account is enough.
- Logo: the official logo published in Fair Value Calculator's `petz00711/fair-value-calculator-mcp` repository on GitHub (`plugins/fair-value-calculator/assets/logo.png`).
