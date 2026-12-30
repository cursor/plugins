# OnArrival

Cursor plugin that connects agents to [OnArrival](https://www.onarrival.com) through OnArrival's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ona by OnArrival compares live flights and hotel rooms for the same trip. Check group totals, baggage and cancellation terms, hold a fare or room, then pay securely on OnArrival.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **OnArrival**.
3. Click **Install**, then complete the OnArrival sign-in prompt.

Or run `/add-plugin onarrival` in chat.

## MCP

```json
{
  "mcpServers": {
    "onarrival": {
      "type": "http",
      "url": "https://mcp.onarrival.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through OnArrival sign-in at `agents.onarrival.com`. OnArrival supports dynamic client registration and CIMD, so there is no client ID or API key to configure. Each person signs in with their own OnArrival account.

## What agents can do

| Category | Tools |
| --- | --- |
| Flights | `flight-search`, `flight-compare`, `flight-explore`, `flight-fare-calendar`, `flight-fare-options`, `flight-fare-rules`, `flight-flexible-dates`, `flight-option-details`, `flight-ancillaries-get`, `flight-ancillaries-update`, `flight-booking-details`, `flight-order-create`, `flight-order-travellers-update`, `flight-price-watch`, `flight-recommend`, `flight-status`, `flight-trip-search` |
| Hotels | `hotel-find`, `hotel-destination-search`, `hotel-compare`, `hotel-details`, `hotel-info`, `hotel-listing`, `hotel-reviews-get`, `hotel-recommend`, `hotel-price-watch`, `hotel-booking-details`, `hotel-order-create`, `hotel-order-add-travellers` |
| Bookings & Checkout | `airport-search`, `booking-list`, `booking-cancel`, `booking-cancel-quote`, `booking-support-request`, `checkout-start`, `checkout-resume`, `checkout-complete`, `checkout-cancel`, `order-payment-initialize`, `feedback-submit` |
| Travellers & Trip Planning | `trip-plan`, `price-watch-list`, `price-watch-stop`, `traveller-list`, `traveller-get`, `traveller-create`, `traveller-update`, `traveller-delete` |

## Docs

- Website: https://www.onarrival.com
- Server URL: https://mcp.onarrival.com/mcp

Logo is the OnArrival logo from the vendor's plugin submission.

## License

MIT
