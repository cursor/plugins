# AskEdith

Cursor plugin that connects agents to [AskEdith](https://askedith.org) through AskEdith's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

AskEdith helps families find care for an aging parent. Tell it a city and what you need, and it shows nearby assisted living, memory care, nursing homes, home care agencies, rehab after a hospital stay, elder law attorneys, hospice and other senior care services. Each result has ratings, an address, a phone number and a website. It covers more than 1 million providers across the US, is free, and needs no sign-up.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **AskEdith**.
3. Click **Install**.

Or run `/add-plugin askedith` in chat.

## MCP

```json
{
  "mcpServers": {
    "askedith": {
      "type": "http",
      "url": "https://mcp.askedith.org/grok/mcp"
    }
  }
}
```

The server needs no authentication, so no sign-in, client ID or API key is needed. All four tools are read-only.

## What agents can do

| Category | Tools |
| --- | --- |
| Senior living | `find_senior_living`: find or compare senior living communities near a US location, with ratings, addresses, phone numbers and websites |
| Home care | `find_home_care`: find or compare in-home care agencies near a US location, for companionship, personal care, dementia care and family caregiver respite |
| Rehab after a hospital stay | `find_rehab_after_hospital`: find rehabilitation and physical therapy providers near a US location after a hospital stay |
| Other senior care providers | `find_senior_care_providers`: find senior care professionals and services near a US location, such as elder law attorneys, geriatric care managers, hospice, financial planners, therapists, pharmacies and area agencies on aging |

## Docs

- Website: https://askedith.org
- Server URL: https://mcp.askedith.org/grok/mcp

Logo is the AskEdith logo from the vendor's plugin submission.

## License

MIT
