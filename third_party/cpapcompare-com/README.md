# CPAPcompare.com

Cursor plugin that connects agents to [CPAPcompare.com](https://cpapcompare.com) through CPAPcompare.com's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare US delivered cash prices for CPAP machines, masks, and replacement parts by exact OEM part number, compare Zepbound vs. CPAP yearly cash cost, calculate Jan 1 DME deductible-reset savings and battery runtime, and check FDA prescription rules.

## Install

Open Cursor Settings -> Plugins, search for **CPAPcompare.com**, and click **Install**. Or run:

```
/add-plugin cpapcompare-com
```

## MCP

```json
{
  "mcpServers": {
    "cpapcompare-com": {
      "type": "http",
      "url": "https://cpapcompare.com/api/mcp"
    }
  }
}
```

CPAPcompare.com is a public MCP server. No sign-in required.

## What agents can do

### Compare prices

| Tool | Description |
| --- | --- |
| `compare_cpap_machines` | Compare delivered US cash prices for CPAP machines from ResMed, React Health, and Transcend. |
| `compare_cpap_masks` | Compare US cash prices for complete mask systems from ResMed, Philips Respironics, and Fisher & Paykel. |
| `match_cpap_supplies_and_prices` | Match compatible supplies to a CPAP machine and mask, with live US cash prices. |
| `compare_cpap_replacement_kit` | Compare a six-filter AirSense replacement kit with the same parts bought loose. |
| `compare_cpap_basket` | Find the lowest delivered total for a preset kit or a list of CPAP part numbers. |
| `compare_repeat_supply_quantity` | Compare delivered prices for an exact quantity of a repeat supply across sellers and pack sizes. |
| `compare_cpap_purchase_options` | Compare a replacement part as a single purchase and as a subscription. |

### Identify parts

| Tool | Description |
| --- | --- |
| `identify_cpap_part` | Identify a replacement part number from what the equipment looks like. |
| `lookup_resmed_mpn` | Check box contents, compatibility, prescription requirement, and live US prices for an official part number. |
| `find_urgent_cpap_part` | Find compatible replacement parts while traveling and which US retailers can deliver by a target date. |

### Costs and insurance

| Tool | Description |
| --- | --- |
| `calculate_annual_cpap_replacement_cost` | Calculate 12 months of replacement supply costs for a CPAP machine and mask. |
| `compare_dme_deductible_reset` | Compare a deductible-reset resupply invoice with US cash prices for the same equipment. |
| `lookup_hcpcs_code` | Decode a Medicare CPAP billing code into replacement limits, prescription rules, and cash prices. |
| `compare_zepbound_vs_cpap` | Compare the cash cost of CPAP with Zepbound self-pay prices over 1 and 3 years. |

### Prescriptions, tests and batteries

| Tool | Description |
| --- | --- |
| `check_cpap_rx` | Check US FDA prescription rules for a type of CPAP equipment, with prescription renewal and home sleep test options. |
| `compare_home_sleep_tests` | Compare US cash prices for home sleep apnea tests with in-lab sleep studies. |
| `calculate_cpap_battery_runtime` | Calculate battery runtime and airline carry-on compliance for a CPAP machine. |

## Docs

- Website: https://cpapcompare.com
- MCP server: https://cpapcompare.com/api/mcp

Logo is the CPAPcompare.com logo from the vendor's plugin submission.

## License

MIT
