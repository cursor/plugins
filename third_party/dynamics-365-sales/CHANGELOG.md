# Changelog

All notable changes to this plugin will be documented here.

## 1.0.0 — initial release

- Added the `dynamics-365-sales` plugin, the opt-in for the Microsoft Dynamics 365 Sales MCP server that Cursor hosts and credentials.
- Carries no MCP server definition: the server is Cursor-side, so installing the plugin and setting the team's organization URL is the whole configuration.
- Auth is Cursor-managed OAuth against Microsoft (Entra ID). Work or school accounts only; a tenant admin may need to consent first.
- A team admin sets `ORGANIZATION_URL`; changing it later asks every member to sign in again.
- Logo: Microsoft's Dynamics 365 mark.
