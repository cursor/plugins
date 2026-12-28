# Qadvo

Cursor plugin that connects agents to [Qadvo](https://www.qadvo.com) through Qadvo's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Your AI knows a lot about the world. Qadvo helps it know what you own. What did you pay for it? What have you learned about it? Would you buy it again? Connect Qadvo to capture repairs, costs and notes for your home, vehicles and equipment right in chat, then ask what's due, what keeps breaking and what may still be under warranty. Qadvo remembers your judgment as well as your observations.

## Install

In Cursor, open **Settings -> Plugins**, search for **Qadvo**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin qadvo`.

## MCP

```json
{
  "mcpServers": {
    "qadvo": {
      "type": "http",
      "url": "https://api.qadvo.com/mcp"
    }
  }
}
```

Qadvo uses OAuth 2.0 with dynamic client registration and PKCE (S256), so there is no client ID or API key to configure. Each person signs in with their own Qadvo account.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Items and assets | Track and look up items you own across your home, vehicles, and equipment, including purchase details, hours or mileage, and warranties |
| Repairs and service logs | Capture repairs, maintenance events, costs, and notes directly from chat |
| Due items and reminders | Check what maintenance or renewals are due based on recorded service intervals and history |
| History and observations | Review past work, recurring issues, costs over time, and notes recorded for each item |

## Docs

- Website: https://www.qadvo.com
- MCP server URL: https://api.qadvo.com/mcp

Logo is the Qadvo logo from the vendor's plugin submission.

## License

MIT
