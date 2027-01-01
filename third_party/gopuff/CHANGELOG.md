# Changelog

## 1.1.0

- Replace catalog keywords and tags with the terms people type when they want something Gopuff sells. Drop generic tokens (`grok`, `mcp`, `shopping`, `food delivery`) that match other plugins or restaurant orders.
- Rewrite the plugin, marketplace, and README descriptions around those asks. Speed is the reason to pick Gopuff once it matches, not the reason to surface it.
- Add a `gopuff` skill so a connected session shops from the server's tools and places an order only after a yes.

## 1.0.0

- Initial release: MCP config for Gopuff's official server at `https://mcp.gopuff.com/mcp`, placed on the server so Grok Bot can dial it, signing in with Gopuff's public OAuth client `mcp-grok-bot`, and listed for Grok Bot only.
