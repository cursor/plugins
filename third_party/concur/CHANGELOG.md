# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `concur` plugin, the opt-in for the SAP Concur MCP server that Cursor hosts and credentials.
- Carries no MCP server definition: the server is Cursor-side, so installing the plugin and entering the team's Concur app client is the whole configuration.
- Auth is Cursor-managed OAuth against SAP Concur using the team's own app. A team admin enters `CLIENT_ID` and `CLIENT_SECRET`, and optionally `ENVIRONMENT` (`us` or `us-impl`); members then sign in individually.
- Logo: Concur's mark, from the `concur` GitHub organization.
