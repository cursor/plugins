# Unfinity

Cursor plugin that connects agents to [Unfinity](https://unfinity.co) through Unfinity's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare all-in US cash-pay blood work prices across 82 biomarkers & panels and 21 US lab providers (including Quest Diagnostics, Labcorp, Ulta Lab Tests, CalaDX, Walk-In Lab, Private MD Labs, Everlywell, Vitals Vault, Ways2Well, Function Health, and Superpower), with mandatory draw/physician fees, 50-state NY/NJ/RI rules, CMS Medicare CLFS CPT pricing, ZIP blood-draw site hours, and multi-test basket optimization.

## Install

Open Cursor Settings -> Plugins, search for **Unfinity**, and click **Install**. Or run:

```
/add-plugin unfinity
```

## MCP

```json
{
  "mcpServers": {
    "unfinity": {
      "type": "http",
      "url": "https://unfinity.co/api/mcp"
    }
  }
}
```

Unfinity is a public MCP server. No sign-in required.

## What agents can do

### Prices and baskets

| Tool | Description |
| --- | --- |
| `find_bloodwork_prices` | Find US cash-pay prices for a biomarker, CPT code, or panel, including draw and physician fees. |
| `list_biomarkers` | List tracked blood tests and panels with CPT codes and the lowest all-in cash prices. |
| `calculate_lab_basket` | Match a list of blood tests to self-pay combinations in your state without paying twice for tests already in a panel. |

### Comparisons

| Tool | Description |
| --- | --- |
| `compare_baseline_panels` | Compare cash-pay baseline blood panel bundles across US labs, with draw fees and state availability. |
| `compare_longevity_memberships` | Compare longevity memberships such as Function Health, Superpower, and Vitals Vault, with optional state surcharges. |
| `compare_repeat_schedules` | Compare first-year and later-year pricing for repeat blood work. |
| `compare_placement_labs` | Price nursing or clinical placement titers and QuantiFERON against a program checklist or a list of missing labs. |

### Rules, sites and bills

| Tool | Description |
| --- | --- |
| `check_state_lab_rules` | Check a US state's direct-access blood testing laws, eligible self-pay labs, and NY and NJ surcharges. |
| `check_collection_sites` | Compare cash orders and posted collection hours at Quest, Labcorp, and BioReference near a US ZIP code or city. |
| `lookup_cpt_codes` | Decode blood test CPT codes and compare Medicare limits with cash-pay totals. |
| `audit_lab_quote` | Compare an itemized self-pay quote or Good Faith Estimate with cash-pay lab orders and Medicare rates. |

## Docs

- Website: https://unfinity.co
- MCP server: https://unfinity.co/api/mcp

Logo is the Unfinity logo from the vendor's plugin submission.

## License

MIT
