# Carat Hunter

Cursor plugin that connects agents to [Carat Hunter](https://carathunter.com) through Carat Hunter's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Compare the latest prices for the same certified diamond across retailers. Search natural and lab-grown diamonds, look up a report number, check a quoted price against the typical one, and find buying guides. Every price carries its date. No account needed, read only.

## Install

Open Cursor Settings -> Plugins, search for **Carat Hunter**, and click **Install**. Or run:

```
/add-plugin carat-hunter
```

## MCP

```json
{
 "mcpServers": {
  "carat-hunter": {
   "type": "http",
   "url": "https://carathunter.com/mcp"
  }
 }
}
```

Carat Hunter's read-only diamond search and price comparison tools work without signing in. The server also supports OAuth 2.0 with dynamic client registration.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_diamonds` | Search certified diamonds listed by retailers worldwide, with the latest cross-retailer prices we have seen. Returns up to 10 stones with specs, the cheapest confirmed price for that exact stone and how much less it is than a typical retailer's, with the date we last saw them, how many retailers list it and a Carat Hunter grade. Prices are in US dollars. With region: the shopper's currency, only stones that retailers selling to that region list, and how many of each stone's retailers sell there. With language: the answer in that language. Stones with no recently confirmed price are left out. Filters: shape, carat, colour, clarity, origin, price, cut, lab, fluorescence, polish and symmetry. Sort "best" (the default) orders by the Carat Hunter grade; "value" takes the best graded stones and puts first those furthest below a typical retailer's price; "price_low" and "price_high" order by the cheapest confirmed price. An argument not listed here is refused with the list of accepted ones. The answer ends with a link to the same search on carathunter.com and a link that compares the first stones side by side. The answer does not say which retailer has which price. |
| `get_diamond` | Details and the latest confirmed prices for one diamond (the cheapest, the typical retailer's price and how much less the cheapest is), with the date we last saw them, by its Carat Hunter id. The id is the number at the end of a diamond's carathunter.com address. For a stone with at least three retailers with a recently confirmed price, it also says how many of them allow at least 30 days for a return. With quoted_price_usd: how far a quoted price is above or below typical. With region: the prices in the shopper's currency and how many of the stone's retailers sell there. With language: the answer in that language. For a diamond no longer listed, its record: the last listed price and that day (an asking price, not a recorded sale), the period Carat Hunter tracked it and how many retailers listed it. |
| `lookup_certificate` | A diamond's record on Carat Hunter, by its grading report number (GIA, IGI, HRD, GCAL and others). If retailers list it now: how many, the price range between them as of the date we last saw it, and, with at least three of them, how many allow at least 30 days for a return. If it is no longer listed: its last listed price and that day (an asking price, not a recorded sale), the period Carat Hunter tracked it and how many retailers listed it. With quoted_price_usd: how far a quoted price is above or below the typical retailer's price. With region: the prices in the shopper's currency and how many of the stone's retailers sell there. With language: the answer in that language. |
| `price_check` | Typical listed prices for a spec (carat size, colour, clarity, shape, origin) across all retailers Carat Hunter tracks, with the day they were measured, as its insights page shows them: stones with a report number and a recently confirmed price, the median and typical range (10th to 90th percentile) of those three or more retailers list (of all where fewer than ten are), how many retailers list them, some of the retailers that stock them (without their prices), and how much the same certified stone typically varies between retailers. Carat sizes: 0.3, 0.5, 0.75, 1, 1.5, 2, 3, 5. The answer leads with the size itself, as the page does. A "1 ct" price is for stones of 0.95 to 1.05 ct, the size the spec pages lead with. The wider band that follows starts at the size (1 covers 1.00 to 1.49ct) and is named by its range. With quoted_price_usd: how far a quoted price is above or below the median. With region: the figures in the shopper's currency. With language: the answer in that language. |
| `market_overview` | How many certified diamonds are for sale now and from how many retailers, the figures Carat Hunter states everywhere, and the latest month of the Caratlytics Diamond Price Index: the median listed price per carat of natural and lab-grown diamonds and the change on the month before. With a link to the latest weekly market report. |
| `changes_since` | What changed since a date, for one diamond or for one spec: the figures on that day and the figures now, each with its date. For a diamond (its Carat Hunter id, or its carathunter.com address as diamond_url): whether it is still listed, how many retailers list it and its cheapest confirmed price, then and now. For a spec (carat size, colour, clarity, shape, origin): how many stones are listed, how many of them have a report number and a confirmed price, and the typical price (the median of the cheapest confirmed prices of the ones three or more retailers list, or of all of them where fewer than ten are), then and now. Carat sizes: 0.5, 0.75, 1, 1.5, 2, 3, each the band around it (1 covers 0.95 to 1.05 ct). since is a day written YYYY-MM-DD, from 90 days back to yesterday; left out, a week back. |
| `find_guide` | Carat Hunter's own guides on a question about choosing, checking, buying, insuring or selling a diamond: up to three, each with its title, what it covers, its address and, where the guide holds one, its own question and answer on the subject. With language: the guides in that language. |

## Docs

- Website: https://carathunter.com
- MCP server: https://carathunter.com/mcp

Logo is the Carat Hunter logo from the vendor's plugin submission.

## License

MIT