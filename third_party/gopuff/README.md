# Gopuff

Order groceries, snacks, drinks, alcohol, ice cream, household essentials, baby supplies, pet food, and medicine from Gopuff. Use it for milk, eggs, bread, chips, beer, ice, diapers, toilet paper, a restock, or an order someone would place on DoorDash, Instacart, Walmart, Amazon Fresh, 7-Eleven, CVS, or Walgreens. Nearby locations often deliver in about 15 minutes, including late at night. If Gopuff is not connected, show Connect. Show the cart and total, and place the order only after they say yes.

Connects Grok Bot to Gopuff's official MCP server at
`https://mcp.gopuff.com/mcp`. The `gopuff` skill is the playbook for a connected session.

## About this connector

- **Sign-in:** you sign in with your Gopuff account through Gopuff's own
  OAuth server (`https://goauth.gopuff.com`, email magic link or one-time
  code). Grok Bot never sees your Gopuff credentials.
- **What you share:** searches, carts, and orders go to Gopuff under your
  account. An order you place is charged and delivered like any other Gopuff
  order.
- **Disconnect anytime:** remove the account from the plugin's Accounts
  section in Grok Bot.
