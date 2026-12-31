# Fixus

Cursor plugin that connects agents to [Fixus](https://fixus.com.br) through Fixus's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Fixus is a Brazilian procurement platform for businesses. Connect your account to check quotes, compare supplier proposals by total cost, follow orders and prepare new quotes, proposals and orders in plain language. Every action that sends something to another company is reviewed and confirmed by the user on fixus.com.br. The connector is free on every plan. Interface and data are in Portuguese (BRL).

## Install

Open Cursor Settings -> Plugins, search for **Fixus**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin fixus
```

## MCP

```json
{
  "mcpServers": {
    "fixus": {
      "type": "http",
      "url": "https://fixus.com.br/mcp"
    }
  }
}
```

Fixus requires OAuth sign-in with a Fixus account.

The Fixus interface and data are in Portuguese, with amounts in Brazilian reais (BRL). Anything sent to another company is reviewed and confirmed by you on fixus.com.br.

## What agents can do

| Tool | Description |
| --- | --- |
| `listar_cotacoes` | List your company's quote requests with their status, proposals received, and response deadlines (buyers only). |
| `ver_cotacao` | View the items, quantities, and status of one of your quote requests. |
| `ver_comparativo` | Compare supplier proposals by total cost, item by item and overall (buyers only). |
| `listar_cotacoes_recebidas` | List quote requests you were invited to or that are open in your categories (suppliers only). |
| `listar_pedidos` | List your company's orders and the current stage of each. |
| `ver_pedido` | View an order's stage, amounts, freight, tracking, and expected delivery. |
| `preparar_cotacao` | Prepare a draft quote request for you to review and confirm (buyers only). |
| `preparar_proposta` | Prepare a draft proposal for a quote request you received (suppliers only). |
| `preparar_pedido` | Prepare a draft order from the winning proposals (buyers only). |
| `preparar_atualizacao_pedido` | Prepare a draft update to an order's stage, or a refusal or cancellation (suppliers only). |
| `confirmar_acao` | Send a prepared action after you confirm it. |

## Docs

- Website: https://fixus.com.br
- MCP server: https://fixus.com.br/mcp

Logo is the Fixus logo provided by Fixus.

## License

MIT
