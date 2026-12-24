# Torim

Cursor plugin that connects agents to [Torim](https://torim.ai) through Torim's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find service businesses in Israel, from barbers and nail studios to physiotherapy and garages, see the times that are really free, and book, move or cancel your own appointments. You can also join a waiting list. Sign in with a free Torim account and choose what to allow: viewing only, or booking too. Torim never takes a payment through the plugin; when a booking needs a payment or a form, you get a link to finish on torim.ai.

## Install

In Cursor, open **Settings -> Plugins**, search for **Torim**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin torim
```

## MCP

```json
{
  "mcpServers": {
    "torim": {
      "type": "http",
      "url": "https://torim.ai/api/customer/mcp"
    }
  }
}
```

Torim uses OAuth 2.0 with dynamic client registration (DCR) and Client ID Metadata Documents (CIMD), so there is no client ID or API key to configure. Each person signs in with their own free Torim account and chooses viewing-only or booking access.

## What agents can do

| Tool | Description |
| --- | --- |
| `my_appointments` | List the user's own appointments |
| `find_businesses` | Find Israeli service businesses |
| `list_services` | List a business's services and prices |
| `list_free_times` | List free appointment slots for a service |
| `list_move_times` | List available times an appointment can move to |
| `book_appointment` | Create a booking for a service appointment |
| `move_appointment` | Reschedule an existing appointment |
| `cancel_appointment` | Cancel an existing appointment |
| `join_waiting_list` | Join a service's waiting list |

## Docs

- Website: https://torim.ai
- MCP Server URL: https://torim.ai/api/customer/mcp

Logo is the Torim logo from the vendor's plugin submission.

## License

MIT
