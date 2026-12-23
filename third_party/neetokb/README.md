# NeetoKB

Cursor plugin that connects agents to [NeetoKB](https://www.neeto.com/neetokb/mcp) through NeetoKB's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Search your knowledge base, draft articles from support conversations, and find content gaps by asking your AI assistant.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **NeetoKB**.
3. Click **Install**, then complete the NeetoKB sign-in prompt.

Or run `/add-plugin neetokb` in chat.

## MCP

```json
{
  "mcpServers": {
    "neetokb": {
      "type": "http",
      "url": "https://connect.neetokb.com/mcp/messages"
    }
  }
}
```

Auth is OAuth through NeetoKB sign-in. NeetoKB supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NeetoKB account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `ArchiveArticle`, `BatchCreateArticles`, `BatchUpdateArticles`, `BulkTrashArticles`, `BulkUpdateArticles`, `ClearFailedSearches`, `ClearInvalidUrls`, `ClearPopularSearches`, `CloneArticle`, `CloneTheme`, `CreateArticle`, `CreateCategory`, `CreateRecommendation`, `CreateRedirection`, `CreateTag`, `CreateTeamMember`, `CreateThemeFont`, `CreateWebhook`, `DeleteArticleSchedule`, `DeleteCategory`, `DeleteRecommendation`, `DeleteRedirection`, `DeleteTag`, `DeleteTeamMember`, `DeleteTheme`, `DeleteThemeFont`, `DeleteTrashedArticle`, `DeleteWebhook`, `DiscardArticleDraft`, `fetch`, `GetArticle`, `GetArticleRevision`, `GetArticleSeoSetting`, `GetCategory`, `GetKbVisits`, `GetMyPreferences`, `GetPublicArticle`, `GetRecommendation`, `GetRedirection`, `GetSeoSetting`, `GetSetting`, `GetTeamMember`, `GetTheme`, `GetThemeConfiguration`, `GetUnlistedLink`, `GetWebhook`, `ListArticleRevisions`, `ListArticles`, `ListArticleSchedules`, `ListAuthors`, `ListCategories`, `ListFailedSearches`, `ListInvalidUrls`, `ListNavigationLinks`, `ListPopularSearches`, `ListRecommendations`, `ListRedirections`, `ListTags`, `ListTeamMembers`, `ListThemes`, `ListTrashedArticles`, `ListWebhookEvents`, `ListWebhooks`, `ListWorkspaces`, `MergeTags`, `PublishTheme`, `RegenerateUnlistedLink`, `ReorderCategoryArticles`, `ReportFeedback`, `RestoreArticle`, `RestoreArticleRevision`, `ScheduleArticle`, `search`, `SearchArticles`, `TrashArticle`, `UnarchiveArticle`, `UpdateArticle`, `UpdateArticleSeoSetting`, `UpdateCategory`, `UpdateMyPreferences`, `UpdateNavigationLinks`, `UpdateNeetoChatIntegration`, `UpdateRecommendation`, `UpdateRedirection`, `UpdateSeoSetting`, `UpdateSetting`, `UpdateTag`, `UpdateTeamMember`, `UpdateTheme`, `UpdateThemeConfiguration`, `UpdateThemeFont`, `UpdateWebhook`, `UploadAttachment` |

## Docs

- Website: https://www.neeto.com/neetokb/mcp
- Server URL: https://connect.neetokb.com/mcp/messages

Logo is the NeetoKB logo from the vendor's plugin submission.

## License

MIT
