# Sokin

Cursor plugin that connects agents to [Sokin](https://sokin.com), the cross-border payments, FX, and treasury platform for businesses, through Sokin's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

See the companies your Sokin login can act for, check multi-currency account balances and transaction ledgers, look up pay-in details, find and validate beneficiaries, get live FX quotes, check the status of payments, and prepare payment instructions for your review. Nothing is sent until you approve it: the agent prepares an instruction and shows you the full details, you confirm it in Cursor, and by default Sokin then holds it until someone approves it in the Sokin portal.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Sokin**.
3. Click **Install**, then complete the Sokin sign-in prompt with your Sokin Corporate Portal login and allow the connection.

Or run `/add-plugin sokin` in chat.

## MCP

```json
{
  "mcpServers": {
    "sokin": {
      "type": "http",
      "url": "https://mcp.sokin.com/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) against Sokin's Auth0 authorization server at `auth.sokin.com`. Discovery is at `mcp.sokin.com/.well-known/oauth-protected-resource/mcp` and `auth.sokin.com/.well-known/oauth-authorization-server`; tokens are issued for the resource `https://mcp.sokin.com/mcp`, no scopes are required, and `offline_access` gives a refresh token. You sign in with your existing Sokin login, so there is no API key, static token, or client ID to configure. Access tokens last 15 minutes and are renewed in the background; you sign in again after 30 days, or after 15 days without using the connection.

Sokin's authorization server does not offer Dynamic Client Registration; it accepts only client ID metadata documents that Sokin has registered (Claude, Claude Code, ChatGPT, and Grok at the time of writing). Cursor's client document (`https://cursor.com/oauth/mcp-client.json`) was not yet registered, so the sign-in fails with `Unknown client` until Sokin adds it.

## Before you connect

You need a Sokin business account and a Sokin Corporate Portal login linked to at least one corporate. The connection sees only what your login can already see in the portal, and tool calls act on your live Sokin accounts. A login that is not linked to a company signs in but gets "no accessible corporates" on the first call.

## Payments need your approval

Three of the 26 tools move real money: `submit_payment_instruction` (sends a payment to a beneficiary), `submit_fx_payment_instruction` (sends a payment, converting currency as it goes), and `settle_fx_quote` (converts money between two of your own accounts). Each is the second half of a pair: `create_payment_instruction`, `create_fx_payment_instruction`, or `create_fx_quote` prepares the instruction and returns the details and a server-minted key, and the submit tool sends exactly what was prepared, once (an identical payment is refused for 12 hours).

- **Keep tool approval on for these tools in Cursor.** Nothing in the protocol stops an agent calling the submit tool once it holds the prepared key, so your approval of each call in Cursor is the check that happens where a mistake would be made. Do not allow-list the three submit tools, nor `update_beneficiary`, which moves no money but replaces a payee's bank details and so changes where future payments go.
- **Sokin holds what is submitted.** Sokin sets up approval rules for every company so that each payment or conversion started through the connector waits for approval in the Sokin portal before it is sent, on top of any approval rules the company already has. Anyone who can edit approval rules in the portal can switch those off; if they do, a submitted payment follows only the company's other rules and can go straight through.
- **Quotes expire in minutes.** An FX conversion or a pay-in-another-currency payment is approved at the quoted rate; if it expires before approval, the portal rejects it or closes it as `Failed` with `FX quote expired at approval`.
- Submitting is not the same as finished. Ask for `get_instruction` to see whether a payment is waiting for approval, processed, rejected, or failed.

`create_beneficiary` and `update_beneficiary` require a one-time code that Sokin emails you. `validate_payment_instruction` is a genuine dry run and sends nothing.

## What agents can do

| Area | Tools |
| --- | --- |
| Companies and accounts | `list_corporates`, `list_accounts`, `get_account` (including pay-in details), `get_account_ledger` |
| Beneficiaries | `list_beneficiaries`, `get_beneficiary`, `get_beneficiary_schema`, `validate_beneficiary`, `create_beneficiary`, `update_beneficiary`, `list_financial_institutions`, `list_financial_institution_branches` |
| Payments | `list_instructions`, `get_instruction`, `get_instruction_request`, `validate_payment_instruction`, `create_payment_instruction` → `submit_payment_instruction`, `create_fx_payment_instruction` → `submit_fx_payment_instruction` |
| FX between your own accounts | `get_fx_quote`, `create_fx_quote` → `settle_fx_quote` |
| Other | `visualize` (chart or diagram), `get_documentation_links`, `play_cheetah_dash` |

Sokin lists 26 tools at the time of writing; 18 only read data. The hosted server is the source of truth for tool names and schemas; see the [Tool Guide](https://docs.sokin.com/sokin-mcp-tool-guide-2415722m0) for what each tool needs and the [Technical Docs](https://docs.sokin.com/sokin-mcp-technical-docs-2393521m0) for exact schemas. Ask for the balances across all your Sokin accounts as a read-only smoke test after connecting; it calls `list_corporates` and then `list_accounts`.

## Notes

- Converting between your own accounts (`get_fx_quote`, `create_fx_quote`, `settle_fx_quote`) is built around an interactive MCP Apps card with a live rate countdown. On a client that does not declare MCP Apps support at `initialize`, `create_fx_quote` and `settle_fx_quote` refuse every call and `get_fx_quote` returns a link to the Sokin portal instead of a rate; paying a beneficiary works either way.
- Responses come back as `text/event-stream`, and the server requires `Accept: application/json, text/event-stream`; Cursor's HTTP transport handles both.
- Paginated tools (`get_account_ledger`, `list_instructions`, `list_beneficiaries`, `list_financial_institution_branches`) return a `next_token` for the next page.
- The connection reaches Sokin over the public internet; a VPN or locked-down network can block the sign-in step.
- Disconnect by removing the plugin in Cursor. Removing it does not undo anything already submitted.

## Docs

- Sokin MCP overview: https://docs.sokin.com/sokin-mcp-10453423f0
- Setup and usage guide: https://docs.sokin.com/sokin-mcp-setup-and-usage-guide-2393519m0
- Tool guide: https://docs.sokin.com/sokin-mcp-tool-guide-2415722m0
- Technical docs: https://docs.sokin.com/sokin-mcp-technical-docs-2393521m0
- Sokin MCP product page: https://sokin.com/mcp
- Server URL: https://mcp.sokin.com/mcp

Logo is Sokin's official cheetah app icon, the 256×256 web clip published on sokin.com; the submitted black wordmark SVG is too wide for a square tile.

## License

MIT
