# Shiftbrook

Cursor plugin that connects agents to [Shiftbrook](https://shiftbrook.com) through Shiftbrook's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Run your staff rota from Grok Bot. Ask who's working, who's off or late, what leave, swaps and timesheets are waiting, and ask for changes like "Put Jo on Friday 9 to 5" or "Approve Amy's leave". Every change is shown as a preview first and saved only after you say yes. For Shiftbrook owners, admins and managers, on every plan including Free.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Shiftbrook**.
3. Click **Install**, then complete the Shiftbrook sign-in prompt.

Or run `/add-plugin shiftbrook` in chat.

## MCP

```json
{
  "mcpServers": {
    "shiftbrook": {
      "type": "http",
      "url": "https://shiftbrook.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Shiftbrook sign-in at `shiftbrook.com`. Shiftbrook supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Shiftbrook account.

## What agents can do

| Category | Tools |
| --- | --- |
| Account | `about_my_shiftbrook`, `locations`, `staff_list` |
| Who is working | `who_is_working`, `whos_off`, `attendance_today`, `person_shifts`, `open_shifts`, `hours_worked` |
| Leave, swaps and timesheets | `leave_balances`, `pending_leave`, `swap_requests`, `timesheets_to_approve` |
| Proposed changes (preview first) | `propose_add_shift`, `propose_edit_shift`, `propose_move_shift`, `propose_reassign_shift`, `propose_delete_shift`, `propose_publish_rota`, `propose_leave_decision`, `propose_swap_decision`, `propose_approve_timesheet` |
| Confirm | `confirm_change` |

## Docs

- Website: https://shiftbrook.com
- Server URL: https://shiftbrook.com/mcp

Logo is the Shiftbrook logo from the vendor's plugin submission.

## License

MIT
