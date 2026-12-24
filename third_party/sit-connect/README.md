# SIT Connect

Cursor plugin that connects agents to [SIT Connect](https://sitconnect.net) through SIT Connect's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

SIT Connect helps students find a place to study abroad. Search programs, universities, tuition, scholarships and student housing, compare programs side by side, and check entry requirements, in 10 languages. Read-only, no account needed.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **SIT Connect**.
3. Click **Install**.

Or run `/add-plugin sit-connect` in chat.

## MCP

```json
{
  "mcpServers": {
    "sit-connect": {
      "type": "http",
      "url": "https://app.sitconnect.net/api/mcp/student"
    }
  }
}
```

SIT Connect is a public read-only MCP server with no sign-in or API key required.

## What agents can do

### Programs

| Tool | Description |
| --- | --- |
| `search_programs` | Search all sitconnect.net destinations for degrees by subject, university name or abbreviation, country, city, language, budget (USD) and scholarship availability. |
| `compare_programs` | Compare 2-4 programmes by ID, with current fees, requirements and availability. Shows whether the application charge already includes the service fee. |
| `get_program_details` | Fetch exact public details and canonical availability for a programme ID. No admission guarantee. |
| `check_entry_requirements` | Get published entry route and academic score thresholds for a programme and the country where education was completed. Does not assess an individual or guarantee admission. |

### Universities and destinations

| Tool | Description |
| --- | --- |
| `search_universities` | Search published universities on sitconnect.net by name, city or abbreviation (UCAM, BLCU). Country and city are catalogue filter identifiers. |
| `get_university_details` | Get the public profile, campus location and published student information for a university slug. |
| `list_destinations` | List countries in the live SIT Connect catalogue, optionally filter by name/code/region. |
| `get_destination_details` | Get live university, city, scholarship and programme counts for a destination country code. |

### Scholarships

| Tool | Description |
| --- | --- |
| `search_scholarships` | Search published university scholarships and funding. Service fees are listed separately; the percentage applies to tuition, not necessarily every expense. |
| `get_scholarship_details` | Get a published partner scholarship by slug; coverage and service fees are separate. |
| `search_world_scholarships` | Search independently offered government, university and foundation scholarships. SIT Connect lists these for information only. |

### Housing and student services

| Tool | Description |
| --- | --- |
| `search_accommodation` | Find published housing listings by city or university. Prices are monthly in their recorded currency; availability and contract need confirmation. |
| `open_student_service` | Get links to the official student portal for account-specific services: applications, documents, payments, support, family access, RED Team, referrals or discounts. |

## Docs

- Website: https://sitconnect.net
- Server URL: https://app.sitconnect.net/api/mcp/student

Logo is the SIT Connect logo from the vendor's plugin submission.

## License

MIT
