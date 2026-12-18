# Morpho

Cursor plugin that connects agents to [Morpho](https://morpho.org) through Morpho's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server, plus Morpho's `safe-transactions` skill.

Morpho is a decentralized lending protocol. Read live Morpho vault, market, position, and docs data, and prepare unsigned transactions for your own wallet to sign. The server never signs or sends anything.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Morpho**.
3. Click **Install**. No sign-in or API key is needed.

Or run `/add-plugin morpho` in chat.

In Grok Bot, open **Settings → Plugins** and install **Morpho**.

## MCP

```json
{
  "mcpServers": {
    "morpho": {
      "type": "http",
      "url": "https://mcp.morpho.org/",
      "placement": "server"
    }
  }
}
```

The plugin ships the server URL only. Morpho documents that the server needs no API key or sign-in, and a read-only `morpho_query_vaults` call worked without any when this plugin was added.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Vaults V1 and V2 | Query and read vaults, with net APY, total assets, liquidity, and curators (`morpho_query_vaults`, `morpho_get_vault`) |
| Markets | Query and read markets (`morpho_query_markets`, `morpho_get_market`) |
| Midnight (fixed rate) | List fixed rate markets and books, and get quotes (`morpho_midnight_list_markets`, `morpho_midnight_list_books`, `morpho_midnight_get_book_quote`) |
| Positions | Read a wallet's vault and market positions (`morpho_get_vault_positions`, `morpho_get_market_positions`, `morpho_midnight_list_user_positions`) |
| Docs | Search the official Morpho docs (`morpho_doc_search`) |
| Transactions | Prepare unsigned deposit, withdraw, supply, borrow, and repay transactions (`morpho_prepare_*`) |

Morpho documents these tools. The hosted server is the source of truth for tool names and schemas; see [Morpho's plugin README](https://github.com/morpho-org/morpho-skills/tree/main/plugins/morpho-mcp) for the current list.

## Skills

| Skill | What it does |
| --- | --- |
| `safe-transactions` | Before any `morpho_prepare_*` call, has the agent look up the vault or market in the same session, read your current position, state the chain, addresses, and amounts, then show the unsigned calls with the simulation result and every warning. It stops if the simulation fails. |

The skill is copied unchanged from Morpho's [morpho-skills](https://github.com/morpho-org/morpho-skills) repo. It is instructions only. The plugin has no hooks and runs nothing on your machine.

## Notes

- The `morpho_prepare_*` tools return unsigned calldata. Your own wallet signs and sends. Check the chain, addresses, and amounts in your wallet before you sign.
- No tool takes a private key or seed phrase. Never paste one into a chat.
- APY is a snapshot, not a promise. The agent reports data. Nothing here is investment advice.
- Morpho's server logs tool calls, including inputs and responses, which can contain public wallet addresses. Morpho's [plugin README](https://github.com/morpho-org/morpho-skills/tree/main/plugins/morpho-mcp#data-handling) describes what it keeps.
- Revoke access by disconnecting the plugin.

## Docs

- Morpho MCP: https://docs.morpho.org/developers/agents/mcp/
- Vendor plugin: https://github.com/morpho-org/morpho-skills
- Server URL: https://mcp.morpho.org/

Logo is Morpho's official mark, `plugins/morpho-mcp/assets/logo.svg` from [morpho-org/morpho-skills](https://github.com/morpho-org/morpho-skills) at `38d0c23`.

## License

MIT. The `safe-transactions` skill is © morpho-org, under the MIT license.
