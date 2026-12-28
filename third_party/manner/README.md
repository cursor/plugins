# Manner

Cursor plugin that connects agents to [Manner](https://www.usemanner.com) through Manner's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Manner is the shared home for your small business's facts, contacts, tasks, skills, roles, and rules. Connect Manner so your AI can read your business knowledge, save new tasks and notes, delete outdated records with a two-step preview, and check finished drafts against your rules and voice before anything goes out.

## Install

1. Open **Cursor Settings -> Plugins**.
2. Search for **Manner**.
3. Click **Install**, then complete the Manner sign-in prompt.

Or run `/add-plugin manner` in chat.

## MCP

```json
{
  "mcpServers": {
    "manner": {
      "type": "http",
      "url": "https://www.usemanner.com/mcp"
    }
  }
}
```

Auth is OAuth with PKCE through Manner sign-in at `usemanner.com`. Manner supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Manner account.

## What agents can do

| Category | Tools |
| --- | --- |
| Read and verify | `ask`, `do` |
| Update and delete | `confirm`, `delete` |

## Docs

- Website: https://www.usemanner.com
- Server URL: https://www.usemanner.com/mcp

Logo is the Manner logo from the vendor's plugin submission.

## License

MIT
