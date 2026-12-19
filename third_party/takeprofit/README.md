# TakeProfit

Cursor plugin that connects agents to [TakeProfit](https://takeprofit.com) through TakeProfit's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

TakeProfit, now called Charting.com, is a cloud charting and trading platform with its own scripting language, Indie, for indicators and strategies. Its MCP server, which identifies itself as Charting.com MCP, lets the agent write and validate Indie scripts against the real runtime, search the docs, indicators, and tickers, manage your saved scripts, alerts, and watchlists, and run strategy backtests.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **TakeProfit**.
3. Click **Install**, then sign in with your own TakeProfit account and approve access.

Or run `/add-plugin takeprofit` in chat.

In Grok Bot, open **Settings → Plugins**, install **TakeProfit**, and complete the same TakeProfit sign-in.

## MCP

```json
{
  "mcpServers": {
    "takeprofit": {
      "type": "http",
      "url": "https://mcp.takeprofit.com/mcp",
      "placement": "server"
    }
  }
}
```

The server asks you to sign in. TakeProfit uses OAuth with dynamic client registration, so the plugin ships the server URL only, with no API key or client ID to configure. Cursor or Grok Bot prompts for TakeProfit sign-in when the plugin connects, and each user signs in with their own TakeProfit account. You sign in with your normal TakeProfit account, the same account you use on charting.com. Until you approve the connection in the browser, the TakeProfit tools stay unavailable.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Tools |
| --- | --- |
| Scripts | `TakeProfit_CreateScript`, `TakeProfit_ReadScript`, `TakeProfit_WriteScript`, `TakeProfit_EditScript`, `TakeProfit_ValidateScript` |
| Your platform scripts | `TakeProfit_ListUserScripts`, `TakeProfit_LoadPlatformScript`, `TakeProfit_SaveScript` |
| Indie docs and rules | `TakeProfit_GetPlaybook`, `TakeProfit_GetIndieDocsTOC`, `TakeProfit_SearchIndieDocs`, `TakeProfit_GrepIndieDocs`, `TakeProfit_GetDocsChapters` |
| Platform docs | `TakeProfit_GetPlatformDocsTOC`, `TakeProfit_SearchPlatformDocs` |
| Indicators and tickers | `TakeProfit_SearchBuiltinsIndicators`, `TakeProfit_SearchMarketplaceIndicators`, `TakeProfit_SearchTickers` |
| Alerts | `TakeProfit_CreateAlert`, `TakeProfit_GetAlert`, `TakeProfit_UpdateAlert`, `TakeProfit_DeleteAlert`, `TakeProfit_ListAlerts`, `TakeProfit_SetAlertState`, `TakeProfit_PreviewAlert`, `TakeProfit_GetUserAlertLog`, `TakeProfit_GetAlertSchema`, `TakeProfit_GetAlertDocs`, `TakeProfit_ListAlertDocs` |
| Watchlists | `TakeProfit_ListWatchlists`, `TakeProfit_GetWatchlist`, `TakeProfit_CreateWatchlist`, `TakeProfit_EditWatchlistSecurities`, `TakeProfit_DeleteWatchlist` |
| Strategy backtests | `TakeProfit_GetStrategyInfo`, `TakeProfit_RunBacktest`, `TakeProfit_GetBacktestReport`, `TakeProfit_ReleaseBacktest` |

TakeProfit's [MCP Server Setup Guide](https://takeprofit.com/docs/guide/platform/ai-assistant/Mcp-server-guide) describes each tool. The hosted server listed 38 tools when this plugin was added.

## Notes

- The server tells the agent to call `TakeProfit_GetPlaybook` before writing Indie code. Pine Script syntax does not compile in Indie, so ask the agent to validate scripts with `TakeProfit_ValidateScript` before you use them.
- `TakeProfit_SaveScript` saves scripts to your account, and the alert and watchlist tools create, change, pause, and delete your real alerts and watchlists. `TakeProfit_DeleteAlert` and `TakeProfit_DeleteWatchlist` cannot be undone.
- Publishing an indicator to the marketplace is done in the TakeProfit IDE, not through this server.
- Revoke access by disconnecting the plugin.

## Docs

- MCP Server Setup Guide: https://takeprofit.com/docs/guide/platform/ai-assistant/Mcp-server-guide
- TakeProfit AI assistant: https://takeprofit.com/docs/guide/platform/ai-assistant/AI-assistant-overview
- Charting.com: https://charting.com
- Server URL: https://mcp.takeprofit.com/mcp

Logo is the Charting.com crosshair mark, from the `chartingcom` GitHub organization avatar, resized to 256×256. takeprofit.com serves the same mark as its site icon.

## License

MIT
