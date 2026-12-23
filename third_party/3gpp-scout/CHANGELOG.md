# Changelog

All notable changes to this plugin will be documented here.

## 1.1.0

- Added the `3gpp-scout` skill, which tells the agent when to use the 3GPP Scout tools and how to cite spec text.
- The README tool table lists the current tools, adding `check_signaling_trace`, `run_core_test` and `explore_formula`.
- Added six skills for specific jobs: `check-signaling-trace`, `explain-failure`, `compare-releases`, `brief-meeting-topic`, `map-requirements`, `match-simulation-setup`.
- Clearer description and keywords, and two example questions.

## 1.0.0 (initial release)

- Added the `3gpp-scout` MCP server pointing at 3GPP Scout's hosted endpoint (`https://api.3gppscout.com/mcp/`).
- Auth uses OAuth 2.1 with 3GPP Scout sign-in and dynamic client registration. No API key or client ID to configure.
- Logo: the 3GPP Scout logo from the vendor's plugin submission.
