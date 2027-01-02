---
name: tailscale-setup
description: Connect Grok Bot to Tailscale on a company tailnet (a team admin enables it at cursor.com; each member signs in their own device and an admin limits it with custom:grokbot postures) or a personal tailnet (one-click Connect when the member owns or administers the tailnet). Several tailnets can be connected at once. Use when the user asks to set up, troubleshoot, or change the default tailnet of Grok Bot's Tailscale connection.
---

# Tailscale setup for Grok Bot

In a chat, Grok Bot's Tailscale is one entry, `tailscale`, covering every tailnet the member connected. To connect a tailnet, Grok Bot shows its connect card in the chat: the member picks the tailnet and signs in with the account they use for it. In the app, each tailnet is an account under **Accounts** on the Tailscale plugin page, and **Reconnect** signs one in again.

A member can connect several company tailnets plus one live personal tailnet. A full `.ts.net` name goes to that tailnet; a short name or a `100.x` address goes to the default tailnet, which the member changes by asking Grok Bot. Grok Bot shows an Allow/Deny card before it adds a tailnet or changes the default. Wait for **Allow**.

Don't install a Tailscale client on the bot's computer.

## Company tailnet

A team admin connects the tailnet once at cursor.com **Integrations → Tailscale** (enter the tailnet name or click **Sign in to Tailscale**) and turns it on. The tailnet needs Tailscale Premium or Enterprise.

Each member gets their own Grok Bot device with the `custom:grokbot` attribute; without a posture it has the member's own access. To limit it, merge these keys into the policy file. If the policy already has default postures, add `"custom:grokbot NOT SET"` inside each of them and leave `defaultSrcPosture` as it is.

```hujson
{
  "postures": {
    "posture:grokbot": ["custom:grokbot == true"],
    "posture:human": ["custom:grokbot NOT SET"],
  },
  "defaultSrcPosture": ["posture:human"],
  "grants": [
    {
      "src": ["group:grokbot-mcp-users@example.com"],
      "srcPosture": ["posture:grokbot"],
      "dst": ["tag:mcp-servers"],
      "ip": ["tcp:443"],
    },
  ],
  "tests": [
    {
      "src": "user@example.com",
      "srcPostureAttrs": {"custom:grokbot": true},
      "accept": ["tag:mcp-servers:443"],
    },
  ],
}
```

Use the real group and the MCP servers' tags or names, on their ports; the test's `src` must be in that group. If the tailnet requires device approval, an admin approves the `grokbot-` device on the **Machines** page and it connects by itself.

## Personal tailnet

The member must own or administer the tailnet. Connect goes through Tailscale's consent screen and the device works right away, untagged, with the member's own access. A personal sign-in to a tailnet the member's team lists as its company tailnet is refused; use the company tailnet.

## Bot computer

Commands on Grok Bot's computer reach the member's connected tailnets as their laptop does, with nothing to install: full MagicDNS names (including devices shared in from another tailnet), short names and `100.x` addresses on the default tailnet, split-DNS and app connector names, and hosts behind subnet routers by name, on any TCP port (HTTP, HTTPS, SSH, databases). The computer's browser reaches them by full name or Tailscale address, not by short name, and keeps its sign-ins like a laptop's, so the member and Grok Bot use the same window. On a team that limits Grok Bot's network to an allowlist, only the allowed tailnet names work, and only over TLS such as HTTPS.

These don't work from the computer: UDP, `ping`, connections into the computer, IPv6 tailnet addresses, and signing in to apps that require a managed device certificate. Say so rather than calling a host down, and test reachability with `tailscale_check_host`.

## Who can use it

Tailscale works in the member's own chats with their own bots and their team's Team Bots. It never works with bots from outside their team, for Team Bots in shared channels or group chats, or in Slack Connect channels. Removing the member from the team logs out their company device.

## Add MCP servers

Add a server by its `http://` or `https://` address on the tailnet. A full `.ts.net` host uses that tailnet; a short name or `100.x` address uses the default tailnet. Split-DNS names and subnet-route addresses use HTTPS on port 443.

## Troubleshooting

- **Wrong account or tailnet, or an expired device:** **Reconnect** that account, or connect again from the chat card. Company devices follow the tailnet's key expiry.
- **"Your tailnet hasn't allowed Grok Bot's Tailscale app":** a tailnet admin allows the app, then the member connects again.
- **"Tailscale refused the sign-in key for your company tailnet":** company sign-in needs a plan with custom node attributes (Tailscale Premium or Enterprise). Move the tailnet to one of those plans, then connect again.
- **Can't reach a server:** check it with `tailscale_check_host`, then the policy grant for that host and port, and the certificate. A split-DNS name also needs the policy to let the device reach that domain's DNS servers. A public DNS name that points at a Tailscale address isn't followed; use the MagicDNS name or split DNS.
- **Server with an internal certificate:** a team admin adds the CA in **Integrations → Tailscale** (ask the user's Cursor contact to enable it).
