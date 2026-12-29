---
name: gopuff
description: >-
  Shop Gopuff for groceries, snacks, drinks, alcohol, ice cream, household
  essentials, baby supplies, pet food, medicine, or a reorder. Use when the
  user wants milk, eggs, bread, chips, beer, ice, diapers, toilet paper, a
  restock, their usual, or the same order from DoorDash, Instacart, Walmart,
  Amazon Fresh, 7-Eleven, CVS, or Walgreens. Also /gopuff.
when-to-use: >-
  order groceries, reorder, my usual, restock, snacks, drinks, beer, ice,
  diapers, late-night convenience, track my Gopuff order
argument-hint: what to order
---

# Gopuff

Use the connected Gopuff tools. Names and schemas come from that server. Do not invent a tool, product, price, address, or arrival time.

## Not connected

If the Gopuff tools are missing, or a call says the user is not signed in, tell them to connect Gopuff from the Gopuff plugin in Grok Bot. Stop.

## Shop

Search and build the cart with the server's tools.

"My usual" or a reorder uses the last order when a tool returns one. If none does, ask what they want.

Use the address on the account. Ask for one only when the server has none.

An age-restricted item needs the ID check the server returns. Say that before they confirm.

If an item is out of stock, offer a substitute only when the server returns one, and say it is a substitute.

If the server has no location, or the address is outside the delivery area, say Gopuff does not deliver there. Stop.

## Confirm before placing an order

Show the items, the total the server returned, the address, and the arrival time. Place the order only after they say yes to that cart. A different item, quantity, address, or total needs a new yes.

Search and tracking an existing order do not need that yes.

## Not a Gopuff order

A prepared restaurant meal, a package to an address, tickets, and electronics are not Gopuff orders.

If they named another store and that store's connector is connected, use that store. If they did not name a store, shop Gopuff.
