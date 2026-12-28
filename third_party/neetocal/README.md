# NeetoCal

Cursor plugin that connects agents to [NeetoCal](https://www.neeto.com/neetocal/mcp) through NeetoCal's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Check availability, book and move meetings, and get answers about your bookings by asking your AI assistant.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **NeetoCal**.
3. Click **Install**, then complete the NeetoCal sign-in prompt.

Or run `/add-plugin neetocal` in chat.

## MCP

```json
{
  "mcpServers": {
    "neetocal": {
      "type": "http",
      "url": "https://connect.neetocal.com/mcp/messages"
    }
  }
}
```

Auth is OAuth through NeetoCal sign-in. NeetoCal supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NeetoCal account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `CheckMeetingSlot`, `CountBookings`, `CreateAutomationRule`, `CreateAvailability`, `CreateBlockedEmails`, `CreateBooking`, `CreateBookingPayment`, `CreateDiscountCode`, `CreateMeeting`, `CreateMeetingAddOnService`, `CreateMeetingAvailability`, `CreateMeetingDuration`, `CreateMeetingOneOffLink`, `CreateMeetingOutcome`, `CreateMeetingSpot`, `CreateMeetingTemplate`, `CreatePrefillToken`, `CreateTeamMember`, `DeleteAutomationRule`, `DeleteBlockedEmail`, `DeleteDiscountCode`, `DeleteMeeting`, `DeleteMeetingAddOnService`, `DeleteMeetingDuration`, `DeleteMeetingOneOffLink`, `DeleteMeetingOutcome`, `DeleteMeetingSpot`, `DeleteMeetingTemplate`, `DeleteTeamMember`, `GetAvailability`, `GetBlockedEmail`, `GetBooking`, `GetBookingLimits`, `GetMeeting`, `GetMeetingAddOnService`, `GetMeetingCalendarPreference`, `GetMeetingDuration`, `GetMeetingOutcome`, `GetMeetingSpot`, `GetMeetingTemplate`, `GetPackage`, `GetPackagePurchase`, `GetRevenueReports`, `GetTeamMember`, `GetWhatsappUsage`, `ListAutomationRules`, `ListAvailabilities`, `ListBlockedEmails`, `ListBookingActivities`, `ListBookingEmails`, `ListBookings`, `ListBookingSmsMessages`, `ListBookingWebhookDeliveries`, `ListBookingWhatsappMessages`, `ListCalendarConnections`, `ListCommonSlots`, `ListDiscountCodes`, `ListEmailTemplates`, `ListHolidays`, `ListHosts`, `ListMeetingAddOnServices`, `ListMeetingDurations`, `ListMeetingOneOffLinks`, `ListMeetingOutcomes`, `ListMeetings`, `ListMeetingSlots`, `ListMeetingSpots`, `ListMeetingTemplates`, `ListMeetingUnavailableSlots`, `ListPackagePurchases`, `ListPackages`, `ListPayments`, `ListRefunds`, `ListTeamMembers`, `ListWorkspaces`, `OpenExtraHours`, `RefundBookingPayment`, `ReportFeedback`, `UpdateAvailability`, `UpdateBlockedEmail`, `UpdateBooking`, `UpdateBookingLimits`, `UpdateBookingPayment`, `UpdateDiscountCode`, `UpdateMeeting`, `UpdateMeetingAddOnService`, `UpdateMeetingAvailability`, `UpdateMeetingCalendarPreference`, `UpdateMeetingDuration`, `UpdateMeetingOutcome`, `UpdateMeetingSpot`, `UpdateMeetingTemplate`, `UpdateTeamMember` |

## Docs

- Website: https://www.neeto.com/neetocal/mcp
- Server URL: https://connect.neetocal.com/mcp/messages

Logo is the NeetoCal logo from the vendor's plugin submission.

## License

MIT
