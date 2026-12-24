# Heritage Passport

Cursor plugin that connects agents to [Heritage Passport](https://www.heritagepassport.co) through Heritage Passport's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Your family history could be the key to a second passport. Tell us where your family came from, as far back as you know. Heritage Passport checks your family against official government rules for 42 countries, then shows you where you stand and what to do next. Ready to claim it? We prepare your record requests and citizenship application, and your forms arrive at your door printed and filled in, ready to sign and mail. Discover what you may be entitled to. Results are preliminary and aren't legal advice.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Heritage Passport**.
3. Click **Install**.

Or run `/add-plugin heritage-passport` in chat.

## MCP

```json
{
  "mcpServers": {
    "heritage-passport": {
      "type": "http",
      "url": "https://www.heritagepassport.co/mcp?src=grok"
    }
  }
}
```

Heritage Passport is a public read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `check_citizenship_by_descent` | Free check of which countries a person qualifies for citizenship in through parents, grandparents or earlier ancestors. Send birth countries and years only, never names. |
| `answer_eligibility_questions` | The Heritage Passport eligibility questionnaire for one country. Call it with no answers to get the first question, then again with all answers so far until it returns a result. |
| `estimate_filing_kit_price` | Price, whether the Signature Filing Kit can be bought online now, and where to go. Call this first when someone asks to buy a kit. Government fees are extra. |
| `list_descent_countries` | Countries Heritage Passport can check for citizenship by descent, with the rule source and date checked where stored. |

## Docs

- Website: https://www.heritagepassport.co
- Server URL: https://www.heritagepassport.co/mcp?src=grok

Logo is the Heritage Passport logo from the vendor's plugin submission.

## License

MIT
