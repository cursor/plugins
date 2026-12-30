# TempGuru

Cursor plugin that connects agents to [TempGuru](https://tempguru.co) through TempGuru's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Plan and estimate costs for temporary event staff in the US and Canada, review labor rules, and get a prefilled quote form to review and submit yourself.

## Install

Open Cursor Settings -> Plugins, search for **TempGuru**, and click **Install**. Or run:

```
/add-plugin tempguru
```

## MCP

```json
{
  "mcpServers": {
    "tempguru": {
      "type": "http",
      "url": "https://mcp.tempguru.co/mcp"
    }
  }
}
```

TempGuru is a public MCP server. No sign-in required.

## What agents can do

| Tool | Description |
| --- | --- |
| `plan_staffing` | Plan event staffing from a city, date, roles, and headcount, with estimated rates and totals, lead-time guidance, and state compliance flags. |
| `save_staffing_plan` | Save a complete staffing plan without contact details for 30 days so it can be shared, resumed, or linked to a later quote request. |
| `get_plan` | Restore a staffing plan saved within the last 30 days by its plan ID. |
| `get_cities` | List configured US and Canadian markets by tier, state, or country, or match one city. |
| `get_roles` | List the event staffing roles TempGuru provides, with descriptions and skill tiers. |
| `get_lead_time_guidance` | Get typical lead-time guidance for an event date and market, subject to confirmation by a TempGuru coordinator. |
| `get_role_pricing` | Get the estimated all-inclusive hourly rate range for a specific role in a specific city. |
| `get_compliance_by_state` | Get an event staffing compliance summary for a US state, including minimum wage, overtime rules, and state-specific rules, as information and not legal advice. |
| `get_policies` | Get TempGuru's published booking and procurement policies, such as minimums, cancellations, insurance certificates, invoice terms, rush fees, and background checks. |
| `get_rate_benchmark` | Get typical hourly bill rates and national ranges by event staffing role from the TempGuru Event Staffing Rate Index, with methodology and a citation. |
| `prepare_quote_form` | Create a prefilled TempGuru quote form from a saved plan for the buyer to review, complete with contact details, and submit. |
| `get_quote_request_status` | Check whether a TempGuru quote request has been received or queued, using its reference number. |

## Docs

- Website: https://tempguru.co
- MCP server: https://mcp.tempguru.co/mcp

Logo is the TempGuru logo provided by TempGuru.

## License

MIT
