# Viirtue

Cursor plugin that connects agents to [Viirtue](https://viirtue.com), the white-label cloud phone (VoIP/UCaaS), AI voice agent, and fax platform sold through MSPs and telecom resellers, through Viirtue's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about the phone system your provider runs on Viirtue the way you would ask a colleague: who called yesterday, whether the front-desk phone is online, how long callers waited in a queue this morning, what the AI voice agents handled this week, or whether a fax went through. The agent looks the answer up live, within the accounts your credential can see and under your organization's compliance policy.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Viirtue**.
3. Click **Install**, then on the Viirtue sign-in page paste the token or enrollment code your provider issued you, enter your name or role, and select **Approve connection**.

Or run `/add-plugin viirtue` in chat.

In Grok Bot, open **Settings → Plugins**, install **Viirtue**, and complete the same Viirtue sign-in.

## MCP

```json
{
  "mcpServers": {
    "viirtue": {
      "type": "http",
      "url": "https://mcp.viirtue.com/mcp",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Viirtue's authorization server at `mcp.viirtue.com`, with the single `mcp` scope. Cursor registers itself and opens the Viirtue sign-in page when the plugin connects, so there is no API key or client ID to configure. Instead of a username and password, the sign-in page asks for the token or enrollment code issued when your access was set up; each connection reaches only the accounts that credential was issued for.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Viirtue's registration endpoint accepts localhost and https Cursor callbacks and rejects custom-scheme URIs.

## Before you connect

- You need access to a phone system that runs on Viirtue, and a Viirtue token or enrollment code from your provider (the MSP or reseller who runs your phone service). Treat the code like a password. An enrollment code usually works once, so a second client needs a new one.
- If your access was set up by an emailed invitation or sign-in code, the sign-in page can email you a fresh code under **Don't have a code? Email me one**. The emailed code works once, only in the browser where you asked, and expires 30 minutes after you ask. The email option cannot create an account; ask your provider or support@viirtue.com for access.
- The sign-in page names the app you are connecting from. Continue only if it is the connection you started yourself.
- Which product families appear depends on what is on your account: if fax or AI voice agents are not turned on for you, their tools are not there.
- Recorded content (call recordings, transcripts, voicemail audio, message text, and fax pages) follows your organization's compliance policy. Depending on the setting it is blocked, delivered with identifying details masked, or delivered in full. When the agent says something is withheld by policy, that is the setting working, not an error.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Phone system | Users and extensions, SIP devices and registration state, phone numbers and their routing, call history and call volume by date range, live active calls, voicemail listings, SMS conversations, and call-flow settings such as time frames, answer rules, auto attendants, blocked numbers, and dial rules |
| Call center | Queues with live statistics, agent status and login history, calls currently waiting, historical statistics by queue, by agent, and by dialed number, and abandoned-call callback lists |
| AI voice agents | Deployed agents and their configuration, whether each is registered to the phone system, call logs with AI summaries, performance metrics and resolution rates, and minutes and usage reports |
| Fax | Fax history with direction, status, page counts, and result codes, per-fax delivery detail, fax numbers and their assignments, notification preferences, and configured webhook destinations |

Almost everything is read-only. The few actions that change anything, such as updating a user's profile or logging a queue agent in or out, are marked as actions, and the server instructs the agent to confirm them with you before running them. It cannot delete anything, provision or re-route anything, or place calls.

Viirtue does not publish tool names; the hosted server is the source of truth for tool names and schemas, and the list the agent sees reflects the products on your account. See the [setup guide](https://mcp.viirtue.com/guide) for example questions. Ask "Are all our desk phones online right now?" as a read-only smoke test after connecting.

## Notes

- Say the time frame ("last Tuesday", "this month") and ask about a shorter period, a single queue, or a single extension when answers are slow or incomplete; Viirtue rate-limits broad questions so they do not compete with live call processing.
- Every lookup is logged with the name you entered at sign-in, and your administrator can revoke a connection at any time. If every request suddenly fails, your access may have been turned off; contact support.
- Viirtue keeps the list of available actions from when the connection was made. If a newly announced feature does not appear, disconnect and reconnect the plugin to refresh it.
- Check with your administrator before using the connection with patient or customer information.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Setup guide, example questions, and troubleshooting: https://mcp.viirtue.com/guide
- Connector overview: https://mcp.viirtue.com/
- Viirtue MCP server (product page, compliance model): https://viirtue.com/white-label-mcp-server/
- Privacy policy: https://viirtue.com/privacy-policy/
- Terms of service: https://viirtue.com/terms-of-service/
- Server URL: https://mcp.viirtue.com/mcp

Logo is Viirtue's official connector icon, published at mcp.viirtue.com/icon.png.

## License

MIT
