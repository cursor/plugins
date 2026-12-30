# NeetoChat

Cursor plugin that connects agents to [NeetoChat](https://www.neeto.com/neetochat/mcp) through NeetoChat's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Reply to conversations, look up contacts, and pull support reports by asking your AI assistant.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **NeetoChat**.
3. Click **Install**, then complete the NeetoChat sign-in prompt.

Or run `/add-plugin neetochat` in chat.

## MCP

```json
{
  "mcpServers": {
    "neetochat": {
      "type": "http",
      "url": "https://connect.neetochat.com/mcp/messages"
    }
  }
}
```

Auth is OAuth through NeetoChat sign-in. NeetoChat supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NeetoChat account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `CreateConversation`, `CreateMessage`, `CreateTeamMember`, `CreateVisitor`, `DeleteMessage`, `DeleteTeamMember`, `GetAttachment`, `GetConversation`, `GetConversationReports`, `GetCustomerSatisfactionReports`, `GetGroupReports`, `GetMessage`, `GetTeamMember`, `GetVisitor`, `ListConversations`, `ListMessages`, `ListTeamMembers`, `ListVisitors`, `ListWorkspaces`, `ReportFeedback`, `UpdateConversation`, `UpdateTeamMember` |

## Docs

- Website: https://www.neeto.com/neetochat/mcp
- Server URL: https://connect.neetochat.com/mcp/messages

Logo is the NeetoChat logo from the vendor's plugin submission.

## License

MIT
