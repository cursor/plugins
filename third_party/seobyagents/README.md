# SeoByAgents

Connect Cursor to [SeoByAgents](https://seobyagents.com) for keyword research, SERP analysis, domain and backlink research, rank tracking, AI visibility checks and listicle research.

## Connection

This plugin uses the remote Streamable HTTP MCP endpoint `https://seobyagents.com/mcp`. Sign in with your own SeoByAgents account through OAuth (PKCE with dynamic client registration). Account activation is currently required. A Bearer API key is also supported through manual client configuration; never put a key into a prompt or commit it to a repository.

After marketplace approval, find SeoByAgents in Cursor Settings → Plugins. Until then, the same endpoint can be configured as a custom remote MCP server. Installation does not grant paid credit.

## Try it

- “Check my SeoByAgents account and show my projects.”
- “Estimate the cost of checking AI visibility for my site before running it.”
- “Research keyword opportunities and stop before spending more than the budget I approve.”

Paid tools use the account balance. Show the estimate and get approval before spending. The general endpoint also exposes purchasing tools, including backlink allocation: an agent must obtain explicit approval for the specific purchase. Account spend limits are managed outside the agent. Search Console tools require a separately authorized Google property; Google setup is not part of this plugin.

The plugin contains only a remote MCP configuration. It has no local executable, lifecycle hooks, telemetry or embedded credentials. Requests go to `seobyagents.com`; the hosted service's privacy policy governs server-side processing.

## Links

- [Documentation](https://seobyagents.com/docs)
- [Pricing](https://seobyagents.com/pricing)
- [Privacy](https://seobyagents.com/privacy)
- [Source](https://github.com/SeoByAgents/seobyagents)
- Support: info@seobyagents.com

## License

MIT (client configuration). Hosted service access is subject to SeoByAgents terms.
