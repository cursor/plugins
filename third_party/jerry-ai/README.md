# Jerry

Cursor plugin that connects agents to [Jerry](https://jerry.ai), the US car-ownership and insurance app, through Jerry's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server, "Jerry Insurance" (`ai.jerry/insurance`).

Jerry is a licensed insurance broker (JERRY INSURANCE AGENCY, LLC, licensed in 50 states and Washington, D.C.) that compares quotes from 100+ insurers. With this plugin an agent shops car, home and renters insurance for the signed-in Jerry customer: it fills in the application, requests quotes, compares them, gets the insurer's confirmed rate on the quote the customer picks, and opens a Jerry checkout page. The customer buys on that page; only the customer presses **Buy** (or **Schedule purchase**).

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Jerry**.
3. Click **Install**, then complete the Jerry sign-in prompt: enter your phone number, type the code Jerry texts you (create a Jerry account there if you don't have one), and approve the permissions the agent asks for.

Or run `/add-plugin jerry-ai` in chat.

In Grok Bot, open **Settings → Plugins**, install **Jerry**, and complete the same Jerry sign-in.

## MCP

```json
{
  "mcpServers": {
    "jerry-ai": {
      "type": "http",
      "url": "https://mcp.jerry.ai/mcp",
      "placement": "server",
      "headers": {
        "X-Jerry-Require-Sign-In": "true"
      }
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Jerry's customer authorization server (`https://auth-micro.prod.getjerry.com/customer`). Cursor registers itself and prompts for Jerry sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own phone number and one-time code and sees only their own data; refresh tokens rotate on every use.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Jerry's registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

Jerry's server answers `initialize` and `tools/list` without a token and only asks for sign-in on the first tool call. The `X-Jerry-Require-Sign-In: true` header is Jerry's documented switch for clients that start sign-in when connecting: with it, the server asks for sign-in when the plugin connects, so you sign in once up front rather than on the first tool call.

## Before you connect

- You need a US phone number and a Jerry account (you can create one during sign-in). Jerry quotes car, home, condo, townhouse, renters and motorcycle insurance in the US; this server handles quotes, confirmed rates and checkout for car, home and renters.
- The details you give the agent (name, date of birth, address, drivers, vehicles, home) go to Jerry and to the insurers Jerry asks for quotes. A confirmed rate needs your email address.
- Nothing is sent to an insurer without your agreement. The tools return a summary and a confirmation token; the agent shows you the summary and sends your yes or no. Prices are estimates until a confirmed rate comes back.
- Payment details and signatures are entered only on Jerry's checkout page, never through the agent. Some purchases finish in the Jerry app; the tools return links that open it.
- Limits: 120 requests a minute per customer and client, and 12 quote or confirmed-rate requests an hour per customer. A 429 means wait and retry.

## What agents can do

Tool names, titles and summaries come from the server's `tools/list` and Jerry's [developer docs](https://mcp.jerry.ai/docs). **Read** tools change nothing; **Write** tools save to your application; **Sends to insurers** tools send your information to insurers and need your yes.

| Tool | Kind | What it does |
| --- | --- | --- |
| `jerry_get_account` | Read | Reads the name, email and phone on the customer's Jerry account. |
| `jerry_start_shopping` | Write | Starts shopping for the insurance the customer wants, or picks up where they left off, and saves what they've said so far. |
| `jerry_update_application` | Write | Saves what the customer tells you: drivers, cars, address, coverage and insurance history. It also adds the drivers and cars Jerry found, once the customer confirms them. |
| `jerry_request_quotes` | Sends to insurers | Asks insurers for quotes after the customer has seen the summary and agreed. |
| `jerry_request_final_price` | Sends to insurers | Selects the quote the customer picked and, once they agree, asks the insurer for its confirmed rate. |
| `jerry_request_checkout` | Sends to insurers | Opens a Jerry checkout page for the confirmed rate the customer picked, after they review the order summary and agree. Only the customer presses Buy (or Schedule purchase). |
| `jerry_answer_purchase_questions` | Sends to insurers | Saves answers to follow-up questions blocking the purchase after the customer presses the purchase button, once the customer confirms them. |
| `jerry_save_policy_cancellations` | Sends to insurers | Replaces the customer's unsigned list of old policies to cancel, after the customer agrees to the summary. |
| `jerry_stop_policy_cancellation` | Sends to insurers | Stops a scheduled cancellation of the customer's old policy, after the customer clearly asks to stop it. |
| `jerry_wait` | Read | Waits while quotes or a confirmed rate come in, and returns them as soon as they're ready. |
| `jerry_get_status` | Read | Shows where shopping stands: what's still needed, what Jerry found, and the summary to confirm when a request is ready. |
| `jerry_get_quotes` | Read | Lists the quotes, cheapest first, and the coverages, discounts and payment plans of up to 4 of them to compare. |

A typical flow: `jerry_start_shopping` → `jerry_update_application` (as the customer answers) → `jerry_request_quotes` → `jerry_wait` → `jerry_get_quotes` → `jerry_request_final_price` → `jerry_wait` → `jerry_request_checkout`, then the customer reviews and buys on the Jerry page. Quotes usually take about a minute; a confirmed rate about 3 to 10 minutes.

## Scopes

Each tool needs one OAuth scope, approved on Jerry's consent screen. Every scope identifier starts with `https://api.jerry.ai/app/`.

| Scope | Allows | Tools |
| --- | --- | --- |
| `account.profile:read` | Read the contact details on your Jerry account | `jerry_get_account` |
| `insurance.profile:write` | Update your insurance application and create your profile | `jerry_update_application` |
| `shopping.intents:read` | Read your shopping rounds, plans and applications | `jerry_wait`, `jerry_get_status` |
| `shopping.intents:write` | Create and update shopping rounds and confirm application reviews | `jerry_start_shopping` |
| `quotes:read` | Read your quotes and quote progress | `jerry_get_quotes` |
| `quotes:write` | Request insurance quotes from insurers | `jerry_request_quotes` |
| `quotes.final_prices:write` | Request a confirmed rate from an insurer, open checkout, and manage old-policy cancellations | `jerry_request_final_price`, `jerry_request_checkout`, `jerry_answer_purchase_questions`, `jerry_save_policy_cancellations`, `jerry_stop_policy_cancellation` |

## Notes

- Write tools take an `idempotencyKey`; the same key with the same input returns the first result instead of repeating the request.
- Jerry keeps rechecking your rates after you buy and tells you when it finds savings.
- To stop the agent using Jerry, uninstall or disconnect the plugin in Cursor. To also end the connection on Jerry's side, or to ask about your data, email hi@jerry.ai. Deleting your Jerry account (Account tab → Delete my account) ends every assistant's access.
- The hosted server is the source of truth for tool names and schemas; the list above may drift from it.

## Docs

- Jerry MCP docs: https://mcp.jerry.ai/docs
- Jerry MCP overview: https://jerry.ai/mcp/
- Server URL: https://mcp.jerry.ai/mcp
- Privacy policy: https://jerry.ai/privacy-policy/
- Terms of use: https://jerry.ai/terms-of-use/

Logo is Jerry's official app icon, the pink arc mark Jerry publishes for its AI assistant listings.

## License

MIT
