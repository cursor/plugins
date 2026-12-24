# Snaplii

Cursor plugin that connects agents to [Snaplii](https://www.snaplii.com/a2m/) through Snaplii's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Pay and save with Snaplii, a pre-funded account with user-controlled permissions and spending limits. Authorize AI spending without sharing your credit card and save an extra 5-10% through gift cards from 500+ brands in Canada and the US.

## Install

1. Download Snaplii (iOS/Android), sign up, and top up Snaplii Cash.
2. In the app, tap More, scroll to the bottom, then Payment Methods > AI Payment Management > + New API Key.
3. Open **Cursor Settings -> Plugins**.
4. Search for **Snaplii**.
5. Click **Install**, then complete the Snaplii sign-in prompt with that key.

Or run `/add-plugin snaplii` in chat.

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

Snaplii supports OAuth 2.1 with PKCE and dynamic client registration, so there is no client ID to configure. Each person signs in on Snaplii's page with an API key from their own Snaplii account.

## What agents can do

| Category | Tools |
| --- | --- |
| Balance | `snaplii_balance`: get the Snaplii Cash balance |
| Browse gift cards | `snaplii_browse_tags`: browse gift card categories; `snaplii_browse_brand`: get gift card brand details; `snaplii_cashback_calc`: calculate gift card cashback |
| Buy gift cards | `snaplii_quote`: quote a gift card purchase; `snaplii_purchase`: buy a gift card, paid from Snaplii Cash |
| My gift cards | `snaplii_giftcard_list`: list my gift cards; `snaplii_giftcard_detail`: get gift card details |
| Referrals | `snaplii_referral_add`: add a referral code |

## Docs

- Website: https://www.snaplii.com/a2m/
- Server URL: https://aipayment.snaplii.com/mcp

Logo is the Snaplii logo from the vendor's plugin submission.

## License

MIT
