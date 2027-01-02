# 7G

Cursor plugin that connects agents to [7G](https://7g.app) through 7G's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Travel eSIMs, your data left, and the calls you share from your 7G Line. Find eSIM plans with exact prices for a country or a whole trip, without signing in. Connect your 7G account to see your eSIMs, data left and expiry, get a private install link, and find orders and receipts. If you have a 7G Line, choose which calls to share, and Grok Bot can read their transcripts and tell you what was said. Plans are bought in the 7G app. The plugin can't buy, place calls, send messages or change your account.

## Install

Open Cursor Settings -> Plugins, search for **7G**, and click **Install**. Or run:

```
/add-plugin 7g
```

## MCP

```json
{
  "mcpServers": {
    "7g": {
      "type": "http",
      "url": "https://mcp.7g.app/grok"
    }
  }
}
```

You can look up eSIM plans without signing in. Account and call tools require OAuth sign-in with a 7G account.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_destinations` | Find the countries, regions, and worldwide destinations 7G sells eSIMs for. |
| `get_plans` | View the eSIM plans for one destination, with exact prices, data, validity, and networks. |
| `find_plans_for_trip` | Find regional or worldwide plans that cover every country of a trip, cheapest first. |
| `keep_my_number_info` | Learn what Keep My Number is, what it costs, and which phone numbers it supports. |
| `keep_my_number_status` | Check whether your Keep My Number is active and what to do next in the 7G app. |
| `get_my_account` | View your account's masked email, credit balance, number of eSIMs, and Keep My Number status. |
| `list_my_esims` | List your eSIMs with their destination, plan, and status. |
| `get_esim_details` | Check an eSIM's data left, expiry, and whether it is installed. |
| `get_esim_install_link` | Get a private link to install one of your eSIMs on your phone. The link expires after 15 minutes. |
| `list_topup_options` | List the data top-ups available for one of your eSIMs, with exact prices. |
| `list_my_orders` | List your past orders, newest first. |
| `get_order_receipt` | Get the card receipt link for a paid order. |
| `list_my_lines` | List the 7G lines you share, with the last 4 digits of each number. |
| `list_call_events` | List unread call activity on your shared lines, oldest first. Calls are kept for 7 days. |
| `get_call` | View a call's direction, times, duration, and whether it was missed or recorded, and mark it read. |
| `get_call_transcript` | Read the machine-made transcript of a call you chose to share, and mark it read. |
| `get_call_notifications` | Check whether 7G notifies the assistant when a call transcript is ready, and where to change that. |

## Docs

- Website: https://7g.app
- MCP server: https://mcp.7g.app/grok

Logo is the 7G logo provided by 7G.

## License

MIT
