# Snaplii

Cursor plugin that connects agents to [Snaplii](https://www.snaplii.com/a2m/) Agent-to-Merchant (A2M) Payments through Snaplii's hosted remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Snaplii is a separate, pre-funded payment account for AI agents. You load **Snaplii Cash** in the Snaplii app, create an API key with a scope and a spending limit, and the agent spends only from that balance within those bounds; it never sees your card or bank credentials. Through this plugin the agent can browse and buy discounted gift cards from brands in Canada and the United States (with vouchers and cashback where offered), read the redemption code, check the balance and owned cards, pay supported billers (Canada), and send Snaplii Cash to another Snaplii user's phone number.

## This plugin can spend money

Read this before you connect:

- **What can be spent:** only the prepaid Snaplii Cash balance in your Snaplii account. No credit card, debit card, or bank account is charged by the agent.
- **Which tools spend:** `snaplii_purchase` (buys a gift card, charged immediately), `snaplii_billpay_pay` (pays a bill; once sent it cannot be undone), and `snaplii_transfer_create` / `snaplii_transfer_finish` (send money to a phone number; a transfer stays cancellable for about 5 minutes, then sends itself). Everything else is read-only or prepares a quote.
- **Where the limits live:** in the Snaplii app, not in Cursor. Each API key carries a scope (`PAY_READ` read-only, `PAY_WRITE` read + purchase + bill pay, `P2P` transfers, `ALL`) and a hard spending limit that you set when you create it. Gift-card purchases count toward the key's daily limit, transfers toward a separate rolling 24-hour per-key limit, and bill payments are **not** capped by the key's limit (they are bounded only by the balance). A key's limit is fixed at creation; create a new key for a different limit. Revoking the key in the app ends every connection made with it.
- **What a connection can do:** Snaplii's sign-in page lists what this connection will be able to do before you paste the key, and the key's scope can narrow it further. At the time of writing the page shown to Cursor listed gift-card purchases, capped by the key's daily limit. A key that only allows transfers cannot be used to connect.

Have the agent show you the quote (`snaplii_quote`, `snaplii_billpay_quote`) and confirm before any purchase, bill payment, or transfer.

## Install

1. In the Snaplii app ([iOS](https://apps.apple.com/app/snaplii/id1596924498) / [Android](https://play.google.com/store/apps/details?id=com.snaplii.app)), load Snaplii Cash, then go to **More → Payment Methods → AI Payment Management → + New API Key**. Pick a scope and a spending limit and copy the key; it is shown only once.
2. Open **Cursor Settings → Plugins**.
3. Search for **Snaplii**.
4. Click **Install**, then complete the Snaplii sign-in prompt: a Snaplii page opens in your browser, shows what the connection will be able to do, and asks for the API key. The key goes to Snaplii only; Cursor receives an OAuth token for this connection, never the key.

Or run `/add-plugin snaplii` in chat.

Requires Cursor 3.22.0 or later on the desktop. Snaplii's authorization server accepts only loopback (`localhost`) redirect URIs for Cursor, so the plugin signs in from Cursor desktop; Cursor Cloud Agents and Cursor on the web cannot complete the sign-in.

## MCP

```json
{
  "mcpServers": {
    "snaplii": {
      "type": "http",
      "url": "https://aipayment.snaplii.com/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) against Snaplii's authorization server at `aipayment.snaplii.com` (scopes `snaplii` and `offline_access`, public client with refresh tokens). Cursor identifies itself with its Client ID Metadata Document or by registering dynamically, so there is no client ID or key to configure in Cursor; the only credential you handle is the API key you paste on Snaplii's own page. Each connection is bound to one key and to the account's country (Canada or United States), which fixes the catalog, currency, and bill-pay availability.

## Before you connect

You need a Snaplii account with a Snaplii Cash balance and an API key created in the app. Snaplii is available for accounts in Canada (CAD) and the United States (USD); bill pay is Canada only.

## What agents can do

| Area | Read | Spend or change |
| --- | --- | --- |
| Balance and gift cards | `snaplii_balance`, `snaplii_browse_tags`, `snaplii_browse_brand`, `snaplii_cashback_calc`, `snaplii_quote`, `snaplii_giftcard_list`, `snaplii_giftcard_detail` | `snaplii_purchase` |
| Bill pay (Canada) | `snaplii_billpay_payees`, `snaplii_billpay_detail`, `snaplii_billpay_history`, `snaplii_billpay_vouchers`, `snaplii_billpay_quote`, `snaplii_billpay_result` | `snaplii_billpay_save`, `snaplii_billpay_pay` |
| Transfers (P2P) | `snaplii_transfer_status`, `snaplii_transfer_list` | `snaplii_transfer_create`, `snaplii_transfer_finish`, `snaplii_transfer_cancel` |

The hosted server lists 21 tools in Snaplii's source at the time of writing; which of them a connection may call depends on the consent shown at sign-in and on the key's scope. The hosted server is the source of truth for tool names and schemas. The local-only tools from Snaplii's stdio server (`snaplii_connect`, `snaplii_init`, `snaplii_config_show`, `snaplii_dashboard`, `snaplii_autopilot`) are not on the hosted server. Call `snaplii_balance` as a read-only smoke test after connecting.

## Notes

- A purchase needs a quote first: `snaplii_browse_brand` returns each denomination's `item_id`, `snaplii_quote` prices it with vouchers and cashback, and `snaplii_purchase` must be called with the same `item_id`, price, and voucher/cashback options. If the quote's `you_pay` is above zero, the balance does not cover the order; top up in the app rather than retrying.
- Snaplii buys the gift card and returns its redemption code; redeeming it on the merchant's site or app is a separate step that this plugin does not perform.
- `snaplii_giftcard_detail` reveals a card's redemption code. Ask for it only when you need it.
- Bill payments cannot be cancelled once sent. Transfers can be cancelled with `snaplii_transfer_cancel` for about 5 minutes after `snaplii_transfer_create`.
- If calls stop working after you delete the key in the Snaplii app, disconnect and reconnect the plugin with a current key.
- Revoke access by disconnecting the plugin in Cursor, or by deleting the API key in the Snaplii app.

## Docs

- Snaplii A2M Payments: https://www.snaplii.com/a2m/
- Server source, tool reference, and remote MCP guide: https://github.com/Snaplii-Inc/agent-to-merchant-payments
- Help center: https://www.snaplii.com/help-center/
- Privacy policy: https://www.snaplii.com/privacy-policy/
- Terms of service: https://www.snaplii.com/terms-and-conditions/
- Server URL: https://aipayment.snaplii.com/mcp

Logo is Snaplii's official wordmark tile, the icon Snaplii ships with its own Cursor plugin.

## License

MIT
