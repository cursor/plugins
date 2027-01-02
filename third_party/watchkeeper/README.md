# Watchkeeper

Cursor plugin that connects agents to [Watchkeeper](https://watchkeeperapp.io/connector) through Watchkeeper's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Watchkeeper is a free, read-only connector for MultiversX (EGLD) wallet security. Check Guardian status and pending changes, including for xPortal wallets; Guardian is MultiversX's on-chain 2FA. Investigate possibly hacked or drained wallets by explaining transactions and flagging recent activity, review staking provider safety, and learn how to set up alerts. No sign-in, wallet connection, or seed phrase is needed.

## Install

Open Cursor Settings -> Plugins, search for **Watchkeeper**, and click **Install**. Or run:

```
/add-plugin watchkeeper
```

## MCP

```json
{
  "mcpServers": {
    "watchkeeper": {
      "type": "http",
      "url": "https://watchkeeperapp.io/mcp"
    }
  }
}
```

Watchkeeper is a public MCP server. No sign-in required.

## What agents can do

### Wallet checks

| Tool | Description |
| --- | --- |
| `check_guardian_status` | Check whether a MultiversX wallet is guarded, its active Guardian, and any pending Guardian change. |
| `explain_transaction` | Explain one MultiversX transaction and whether it matters for wallet security. |
| `wallet_recent_activity` | Summarise up to 25 recent wallet transactions and flag Guardian changes and large outflows. |

### Staking and network

| Tool | Description |
| --- | --- |
| `staking_provider_safety` | Check whether a staking provider's own wallet uses Guardian, with its stake, fee, and node facts. |
| `guardian_adoption_stats` | Get MultiversX network figures for guarded wallets and recent Guardian activity. |

### Guidance and alerts

| Tool | Description |
| --- | --- |
| `how_to_protect_wallet` | Get wallet safety guidance on enabling Guardian, pending changes, and the staking unbonding timeline. |
| `get_wallet_alerts_info` | Learn how Watchkeeper wallet alerts work and get the setup link. It does not create or change an alert. |

## Docs

- Website: https://watchkeeperapp.io/connector
- MCP server: https://watchkeeperapp.io/mcp

Logo is the Watchkeeper logo from the vendor's plugin submission.

## License

MIT
