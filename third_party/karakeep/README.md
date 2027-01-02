# karakeep

Cursor plugin that connects agents to [karakeep](https://karakeep.com) through karakeep's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Karakeep is a bookmark manager for links, notes, images and PDFs. This plugin connects your Karakeep Cloud library, so you can find things you saved by keyword or meaning, read and summarize saved articles, save new links and notes, and organize everything with lists, tags and highlights.

## Install

Open Cursor Settings -> Plugins, search for **karakeep**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin karakeep
```

## MCP

```json
{
  "mcpServers": {
    "karakeep": {
      "type": "http",
      "url": "https://cloud.karakeep.com/mcp"
    }
  }
}
```

karakeep requires OAuth sign-in with a Karakeep Cloud account.

## What agents can do

### Bookmarks

| Tool | Description |
| --- | --- |
| `search-bookmarks` | Search for bookmarks using full-text, semantic, or hybrid search. |
| `get-bookmark` | Get a bookmark by ID. |
| `get-bookmark-content` | Get the content of a bookmark in Markdown. |
| `create-bookmark` | Create a link bookmark or a text bookmark. |
| `update-bookmark` | Update fields on an existing bookmark. |
| `delete-bookmark` | Delete a bookmark with its highlights and assets. |
| `get-asset` | Get a temporary signed URL for downloading an asset. |

### Lists

| Tool | Description |
| --- | --- |
| `get-lists` | Get your lists. |
| `get-list` | Get a single list by ID. |
| `get-list-bookmarks` | List the bookmarks in a list. |
| `get-bookmark-lists` | List every list that contains a bookmark. |
| `create-list` | Create a manual list, or a smart list from a query. |
| `update-list` | Update a list. |
| `delete-list` | Delete a list. Bookmarks inside it are not deleted. |
| `add-bookmark-to-list` | Add a bookmark to a list. |
| `remove-bookmark-from-list` | Remove a bookmark from a list. |

### Tags

| Tool | Description |
| --- | --- |
| `get-tags` | List tags with their bookmark counts. |
| `get-tag` | Get a single tag by ID, including its bookmark counts. |
| `get-tag-bookmarks` | List bookmarks that have a given tag. |
| `attach-tag-to-bookmark` | Attach a tag to a bookmark. |
| `detach-tag-from-bookmark` | Detach a tag from a bookmark. |
| `update-tag` | Rename a tag. |
| `merge-tags` | Merge tags into another tag and delete the merged tags. |
| `delete-tag` | Delete a tag and remove it from its bookmarks. The bookmarks are not deleted. |

### Highlights

| Tool | Description |
| --- | --- |
| `list-highlights` | List highlights across all bookmarks, newest first. |
| `get-bookmark-highlights` | List every highlight on a bookmark. |
| `get-highlight` | Get a single highlight by ID. |
| `create-highlight` | Create a text highlight on a bookmark. |
| `update-highlight` | Update a highlight's color or note. |
| `delete-highlight` | Delete a highlight by ID. |

### Feedback

| Tool | Description |
| --- | --- |
| `submit-feedback` | Report a problem or send feedback about Karakeep to the administrator of the Karakeep server. |

## Docs

- Website: https://karakeep.com
- MCP server: https://cloud.karakeep.com/mcp

Logo is the karakeep logo from the vendor's plugin submission.

## License

MIT
