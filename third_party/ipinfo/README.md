# IPinfo

Cursor plugin that connects agents to [IPinfo](https://ipinfo.io/developers/mcp-server), the IP address data provider, through IPinfo's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up IPv4 and IPv6 addresses in bulk for full IP data, geolocation, and network ownership (ASN, name, domain, and type); check them for VPN, proxy, relay, Tor, hosting, anycast, mobile, and satellite signals and for residential proxies; and check the API usage and remaining quota of the signed-in IPinfo account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **IPinfo**.
3. Click **Install**, then complete the IPinfo sign-in prompt and approve access.

Or run `/add-plugin ipinfo` in chat.

In Grok Bot, open **Settings → Plugins**, install **IPinfo**, and complete the same IPinfo sign-in.

## MCP

```json
{
  "mcpServers": {
    "ipinfo": {
      "type": "http",
      "url": "https://mcp.ipinfo.io/",
      "placement": "server"
    }
  }
}
```

Auth is OAuth with dynamic client registration through IPinfo sign-in. Cursor prompts for it when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own IPinfo account, and lookups count against that account's plan and quota.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path.

## Before you connect

You need an IPinfo account; sign up for free at [ipinfo.io/signup](https://ipinfo.io/signup). The server supports the IPinfo Lite, Core, Plus, and Residential Proxy plans, and what each tool returns depends on your plan (see the table).

## What agents can do

| Tool | Purpose | Plan |
| --- | --- | --- |
| `ipinfo_lookup` | Full IP data: geolocation, network, and metadata | Any; `detailed: true` needs Core or Plus |
| `ipinfo_geolocate` | Country and continent; with `detailed: true`, also city, region, coordinates, timezone, and postal code | Any; `detailed: true` needs Core or Plus |
| `ipinfo_asn` | Autonomous system: ASN, name, and domain; with `detailed: true`, also type and last change | Any; `detailed: true` needs Core or Plus |
| `ipinfo_check_privacy` | VPN, proxy, relay, Tor, hosting, anycast, mobile, and satellite flags | Paid plan |
| `ipinfo_check_residential_proxy` | Residential proxy detection, with the proxy service and when it was last seen | Residential Proxy access |
| `ipinfo_quota` | API usage and remaining quota | Any |

IPinfo documents these tools. The hosted server is the source of truth for tool names and schemas; see [IPinfo's MCP server repository](https://github.com/ipinfo/mcp) for the current list. Call `ipinfo_quota` as a read-only smoke test after connecting; it takes no parameters and returns your request counts and limits.

## Notes

- Every tool only reads; nothing in your IPinfo account changes.
- All tools except `ipinfo_quota` take a list of `ips` and are paginated with `page` and `page_size` (default 25, up to 1000). Only the IPs on the requested page are fetched, so smaller pages use less quota per call. Results are cached in memory, so repeat lookups usually don't use quota.
- Private, loopback, reserved, multicast, and bogon addresses are rejected and reported in `validation_errors`; IPs the API could not resolve are listed under `errors`, not `results`.
- `detailed: false` (the default) queries the Lite endpoint. A tool your plan doesn't cover returns an `ACCESS_DENIED` error rather than partial data.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- IPinfo MCP server: https://ipinfo.io/developers/mcp-server
- IPinfo MCP server source: https://github.com/ipinfo/mcp
- IPinfo Lite API: https://ipinfo.io/developers/lite-api
- Server URL: https://mcp.ipinfo.io/

Logo is the official logo published in IPinfo's `ipinfo/mcp` repository on GitHub (`plugins/ipinfo/assets/logo.png`).

## License

MIT
