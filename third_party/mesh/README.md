# Mesh

Cursor plugin that connects agents to [Mesh](https://me.sh) through Mesh's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Mesh brings your personal and professional network into Grok and Grok Bot, making it easier to remember people and act on the relationships that matter.

Connect your email, calendar, X, WhatsApp, or other social networks to import everyone you know. Search contacts by name, company, location, or interaction history; review contact details, notes, emails, meetings, and reminders; create or update contacts; organize groups; and merge duplicates.

## Install

Open Cursor Settings -> Plugins, search for **Mesh**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin mesh`.

## MCP

```json
{
  "mcpServers": {
    "mesh": {
      "type": "http",
      "url": "https://mcp.me.sh/mcp"
    }
  }
}
```

Mesh supports dynamic client registration with OAuth, so there is no client ID or API key to configure. Each person signs in with their own Mesh account.

## What agents can do

### Contacts & Search

| Tool | Description |
| --- | --- |
| `getContact` | Get details for a contact |
| `getContacts` | List contacts |
| `searchContacts` | Search contacts by name, company, location, or history |
| `searchContactsGuide` | Get guidance on contact search filters |
| `createContact` | Create a new contact |
| `updateContact` | Update an existing contact |
| `archiveContact` | Archive a contact |
| `restoreContact` | Restore an archived contact |
| `listDuplicates` | List potential duplicate contacts |
| `mergeContacts` | Merge duplicate contacts |
| `dismissDuplicate` | Dismiss a duplicate contact suggestion |

### Groups

| Tool | Description |
| --- | --- |
| `getGroups` | List contact groups |
| `createGroup` | Create a contact group |
| `updateGroup` | Update a contact group |
| `addSearchResultsToGroup` | Add contact search results to a group |

### Notes, Timeline & Reminders

| Tool | Description |
| --- | --- |
| `getNotes` | List notes |
| `createNote` | Create a note |
| `updateNote` | Update a note |
| `deleteNote` | Delete a note |
| `getInteractions` | Get interaction history |
| `getTimeline` | Get relationship timeline |
| `getDates` | Get important dates |
| `getReminders` | List reminders |
| `getUpcoming` | Get upcoming dates and reminders |

### Account

| Tool | Description |
| --- | --- |
| `getUserInformation` | Get information about the signed-in Mesh user |

## Docs

- Website: https://me.sh
- MCP server: `https://mcp.me.sh/mcp`

Logo is the Mesh logo from the vendor's plugin submission.

## License

MIT
