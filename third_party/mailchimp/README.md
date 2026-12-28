# Mailchimp

Cursor plugin that connects agents to [Mailchimp](https://mailchimp.com) through Mailchimp's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Look up audiences, contacts, and tags, build segments, draft and schedule campaigns, send test emails, and pull campaign reports down to link clicks in the signed-in Mailchimp account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Mailchimp**.
3. Click **Install**, then complete the Mailchimp sign-in prompt.

Or run `/add-plugin mailchimp` in chat.

## MCP

```json
{
  "mcpServers": {
    "mailchimp": {
      "type": "http",
      "url": "https://mcp.mailchimp.com/mcp"
    }
  }
}
```

Auth is OAuth. Cursor prompts for Mailchimp sign-in when the plugin connects — there is no API key or token to paste. If the prompt doesn't appear, select the server in MCP settings and choose **Login**.

## Permissions

The Mailchimp permissions screen splits access into three groups:

| Group | Default | Covers |
| --- | --- | --- |
| Read | On | Audiences, contacts, segments, campaigns, reports, and store data |
| Write | Off | Creating and updating contacts, segments, and campaign drafts |
| Send | Off | Test sends and scheduling campaigns |

Turn on Write or Send at sign-in if you need them. To change permissions later, disconnect the client in Mailchimp and connect again.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Audiences & contacts | List audiences, look up contacts and tags, and count contacts |
| Segments | Build segments from conditions and preview estimated contact counts |
| Campaigns | Draft campaigns, send test emails, and schedule sends |
| Reports | Pull open, click, link, and domain-level campaign performance |
| E-commerce | Read store, product, and order data from a connected store |

The hosted runtime is the source of truth for tool names and schemas. Try "Which audiences do I have, and how many contacts are in each?" as a read-only smoke test after connecting.

## Notes

- Tool calls run as the Mailchimp user who authorizes the connection, and can never exceed that user's role. A Viewer gets read-only access even if Write is granted.
- Every write returns a preview in chat and only runs after you confirm.
- If you belong to several Mailchimp accounts, you pick one at sign-in.
- Store data requires an e-commerce store connected to Mailchimp.
- Some MCP clients ask you to sign in again about once an hour, and permission choices aren't carried over.

## Docs

- Getting started: https://mailchimp.com/developer/mcp/guides/getting-started
- Connect to the server: https://mailchimp.com/developer/mcp/guides/connect
- Server URL: https://mcp.mailchimp.com/mcp

Logo is Mailchimp's official mark, from the `mailchimp` GitHub organization.

## License

MIT
