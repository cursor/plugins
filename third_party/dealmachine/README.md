# DealMachine

Cursor plugin that connects agents to [DealMachine](https://www.dealmachine.com), the US property and owner data platform for real estate investors, through DealMachine's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Discover property and people filters, fields, and locations; count, search, look up, and export properties; find comparable sales; count, search, and look up people; enrich a property by address, coordinates, or APN and a person by email, phone, or name to find owners and their contact data; and check usage, plans, and account details in the signed-in DealMachine account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **DealMachine**.
3. Click **Install**, then complete the DealMachine sign-in prompt and approve access.

Or run `/add-plugin dealmachine` in chat.

In Grok Bot, open **Settings → Plugins**, install **DealMachine**, and complete the same DealMachine sign-in.

## MCP

```json
{
  "mcpServers": {
    "dealmachine": {
      "type": "http",
      "url": "https://mcp.dealmachine.com",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.1 through DealMachine sign-in, with dynamic client registration. Cursor or Grok Bot prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own DealMachine account, and the connection uses that account's organization permissions.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need a DealMachine account. A free account can discover fields and filters, count matches, and get cost estimates without spending data credits. Enrichment needs a paid subscription, and searches, lookups, and exports can spend data credits.

## What agents can do

| Area | Tools |
| --- | --- |
| Discovery & account | `dealmachine_filters`, `dealmachine_fields`, `dealmachine_location_search`, `dealmachine_usage`, `dealmachine_whoami` |
| Properties | `dealmachine_property_count`, `dealmachine_property_search`, `dealmachine_property_get`, `dealmachine_property_get_many`, `dealmachine_property_export`, `dealmachine_comps` |
| People | `dealmachine_people_count`, `dealmachine_people_search`, `dealmachine_people_get`, `dealmachine_people_get_many` |
| Enrichment | `dealmachine_enrich_address`, `dealmachine_enrich_latlng`, `dealmachine_enrich_apn`, `dealmachine_enrich_email`, `dealmachine_enrich_phone`, `dealmachine_enrich_name` |
| Signup & plans | `dealmachine_signup`, `dealmachine_plans`, `dealmachine_checkout` |

DealMachine documents these 24 tools for hosted MCP 0.3.0. The hosted server is the source of truth for tool names and schemas; see [DealMachine's CLI repository](https://github.com/DealMachine/dealmachine-cli) for the current list. Call `dealmachine_whoami` as a read-only smoke test after connecting.

## Notes

- Filters, fields, locations, usage, identity checks, and count tools are free discovery steps. Have the agent use `dealmachine_filters` and `dealmachine_fields` to find valid IDs, then a count, before a paid search.
- Search, get, enrichment, and `dealmachine_property_export` calls can spend data credits. Check `dealmachine_usage` and confirm the scope and credit cost before a large search or an export.
- To find a specific person by name, use `dealmachine_enrich_name` narrowed by a location, not people search. People export is not available through the MCP server; DealMachine's `dm` CLI offers it.
- `dealmachine_checkout` starts a plan purchase. It needs `confirmed: true` after you approve the exact price, currency, billing interval, and quantity from `dealmachine_plans`, and payment is completed on Stripe. A pending checkout link does not activate a plan.
- Results contain personal data about property owners and residents. Do not treat a missing phone number, email, or valuation as known.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- DealMachine MCP server, CLI, and skill: https://github.com/DealMachine/dealmachine-cli
- DealMachine API docs: https://api.docs.dealmachine.com
- Server URL: https://mcp.dealmachine.com

Logo is the official App Store icon from the DealMachine for Real Estate app by DealMachine Operations, Inc.

## License

MIT
