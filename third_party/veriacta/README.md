# VeriActa

Cursor plugin that connects agents to [VeriActa](https://veriacta.ai) through VeriActa's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

VeriActa gives the agent the official text of EU law and the law of Poland, Spain, Germany, Denmark, the Netherlands, Ireland, Finland, France, Sweden, Italy, Czechia, Estonia and Slovakia, read from each government's own source. Ask a tax, accounting or legal question, or build legal and compliance features, and the agent gets the provisions in force on the date you mean, quoted in full with their citation and a link to the official source, instead of article numbers from memory.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **VeriActa**.
3. Click **Install**, then complete the VeriActa sign-in prompt.

Or run `/add-plugin veriacta` in chat.

## MCP

```json
{
  "mcpServers": {
    "veriacta": {
      "type": "http",
      "url": "https://veriacta.ai/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through VeriActa sign-in at `veriacta.ai`. VeriActa supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own VeriActa account. New accounts get 200 free credits at sign-up.

## What agents can do

| Category | Tools |
| --- | --- |
| Law | `jurisdictions`, `law_lookup`, `case_law_lookup` |
| Codes and guidance | `classification_lookup`, `guidance_lookup` |
| Companies | `company_lookup` |

## Docs

- Website: https://veriacta.ai
- Server URL: https://veriacta.ai/mcp

Logo is the VeriActa logo from the vendor's plugin submission.

## License

MIT
