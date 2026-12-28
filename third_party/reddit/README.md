# Reddit

Cursor plugin that connects Grok Bot to your [Reddit](https://www.reddit.com) account through Cursor's remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search posts and communities, read threads and comments, look up profiles, and list the communities you follow, as the signed-in Reddit account.

## Install

1. Open **Grok Bot Settings → Plugins**.
2. Search for **Reddit**.
3. Click **Install**, then complete the Reddit sign-in prompt.

## MCP

```json
{
  "mcpServers": {
    "reddit": {
      "type": "http",
      "url": "https://api.cursor.com/rest-mcp/reddit/mcp"
    }
  }
}
```

Auth is OAuth 2.0 against Reddit with the scopes `identity`, `read`, `mysubreddits`, and `history`. Grok Bot prompts for Reddit sign-in when the plugin connects. Reddit's rate limit is shared by every user of Cursor's Reddit app, so a busy period can ask you to retry later.

## Tools

- **Account:** `get_me`, `list_my_subreddits`
- **Posts and comments:** `search_posts`, `list_subreddit_posts`, `get_post_comments`, `get_more_comments`, `get_things_by_id`
- **Communities:** `get_subreddit`, `get_subreddit_rules`, `search_subreddits`
- **People:** `get_user`, `list_user_content`

Where Cursor has turned on Reddit writes for your account, sign-in also asks for `submit`, `edit`, and `save`, and Grok Bot gets these tools:

- **Writes that always ask:** `submit_post`, `add_comment`, `edit_text`
- **Other writes:** `save_thing`, `unsave_thing`

Posts, comments, and edits are public under your Reddit name, so Grok Bot asks before each one, even when you have saved Always allow. Nothing votes, deletes, or sends a message.

## Docs

- Reddit Data API: https://www.reddit.com/dev/api/
- Reddit Data API terms: https://redditinc.com/policies/data-api-terms

Logo is Reddit's mark, placed on a white tile with padding so it reads well in the UI.
