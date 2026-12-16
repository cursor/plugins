# LeadConnector

Cursor plugin that connects agents to [LeadConnector](https://www.leadconnectorhq.com/) through LeadConnector's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Work with live LeadConnector business data from GrokBot. Search, summarize, create, and update records across your account: contacts, companies, opportunities and pipelines, conversations, calendars and appointments, tasks, and custom objects. Send SMS and email, manage invoices, estimates, orders, subscriptions, products, and coupons, and build and publish workflows. Manage social posts, email campaigns, ads, funnels, websites, blogs, forms, surveys, courses, projects, media, Voice AI agents, knowledge bases, and account settings. Hundreds of actions are available, and new ones appear automatically as they are added.

Sign in with your LeadConnector account and choose which accounts to connect. If you manage multiple accounts, you can connect several and work across them in one conversation. GrokBot can only reach the accounts you authorize. The actions available depend on the permissions you approve and the features enabled on each account.

GrokBot confirms the intended records and account before it makes a change. You can preview any request before it is sent, and GrokBot asks for confirmation before consequential actions such as sending messages, deleting records, or charging payments. Results reflect LeadConnector's response, and missing permissions or unavailable actions are reported.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **LeadConnector**.
3. Click **Install**, then complete the LeadConnector sign-in prompt.

Or run `/add-plugin leadconnector` in chat.

## MCP

```json
{
  "mcpServers": {
    "leadconnector": {
      "type": "http",
      "url": "https://services.leadconnectorhq.com/mcp/cursor/v2"
    }
  }
}
```

Auth is OAuth with Dynamic Client Registration and PKCE, so there is no client ID, API key, or location ID to configure. Each person signs in with their own LeadConnector account and chooses which accounts to connect.

## What agents can do

The server exposes a small set of unified tools that reach the full operation catalog:

| Tool | Purpose |
| --- | --- |
| `list_locations` | List the accounts this connection can use, or return the one bound account |
| `search_operations` | Discover operations by intent, including record searches and create, update, or delete actions |
| `describe_operation` | Inspect an operation's inputs, example payload, required scopes, and safety information |
| `execute_operation` | Run an operation, subject to OAuth scopes, permissions, and built-in safety checks |

Capabilities:

- Read and search CRM data across contacts, companies, opportunities, and custom objects
- Create, update, and delete records
- Send SMS and email messages and manage conversations
- Manage calendars, appointments, and tasks
- Manage invoices, estimates, orders, subscriptions, products, and coupons
- Build, publish, and enroll contacts in workflows
- Manage social posts, email campaigns, ads, funnels, websites, blogs, forms, and surveys
- Manage courses, projects, media, Voice AI agents, knowledge bases, and account settings

Example prompts:

- Summarize my open opportunities by pipeline stage and flag any deals with no activity in the last two weeks.
- Show my appointments for this week and the unread conversations I still need to reply to.
- Find my unpaid invoices from last month and draft a follow-up message for each contact.

## Docs

- Website: https://www.leadconnectorhq.com/
- Support: https://www.leadconnectorhq.com/support
- Privacy policy: https://www.leadconnectorhq.com/privacy-policy
- Terms of service: https://www.leadconnectorhq.com/terms2
- Server URL: https://services.leadconnectorhq.com/mcp/cursor/v2

Logo is the LeadConnector logo from the vendor's plugin submission.

## License

MIT
