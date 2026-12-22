# GestãoClick

Cursor plugin that connects agents to [GestãoClick](https://gestaoclick.com.br) through GestãoClick's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your GestãoClick ERP data in plain language: customers, products and stock, sales, quotes, service orders, purchases, receivables, payables and invoices, with sign-in through your GestãoClick account.

## Install

1. Open Cursor Settings, then Plugins.
2. Search for **GestãoClick** and click Install.
3. Complete the GestãoClick sign-in prompt.

Or run `/add-plugin gestaoclick`.

## MCP

```json
{
  "mcpServers": {
    "gestaoclick": {
      "type": "http",
      "url": "https://app.api.click.app/api/mcp"
    }
  }
}
```

GestãoClick uses OAuth sign-in with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own GestãoClick account.

## What agents can do

| Area | What it does | Tools |
| --- | --- | --- |
| Knowledge | Search and read GestãoClick help content | `buscar_conhecimento`, `ler_conhecimento` |
| ERP resources | List the available ERP resources (customers, products, sales, quotes, service orders, purchases, finance, invoices) and describe their fields | `listar_recursos`, `describe_recurso` |
| ERP data | Read ERP records such as this month's sales; adding or changing records needs explicit confirmation, and actions with outside effects such as issuing invoices or sending email are not run | `chamar_api` |

## Docs

- Website: https://gestaoclick.com.br
- Server URL: https://app.api.click.app/api/mcp

Logo is the GestãoClick logo from the vendor's plugin submission.

## License

MIT
