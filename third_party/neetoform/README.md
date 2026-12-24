# NeetoForm

Cursor plugin that connects agents to [NeetoForm](https://www.neeto.com/neetoform/mcp) through NeetoForm's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask questions about your forms, analyze submissions in plain language, and build new forms by asking your AI assistant.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **NeetoForm**.
3. Click **Install**, then complete the NeetoForm sign-in prompt.

Or run `/add-plugin neetoform` in chat.

## MCP

```json
{
  "mcpServers": {
    "neetoform": {
      "type": "http",
      "url": "https://connect.neetoform.com/mcp/messages"
    }
  }
}
```

Auth is OAuth through NeetoForm sign-in. NeetoForm supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NeetoForm account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `AddCustomDomain`, `AddQuestion`, `AddQuestions`, `ArchiveForms`, `CloneForm`, `CreateAccessControlInvitations`, `CreateAutomationRule`, `CreateCondition`, `CreateDiscountCode`, `CreateForm`, `CreateFormFromTemplate`, `CreateImageUpload`, `CreateMessageTemplate`, `CreateTeamMember`, `CreateThankYouPage`, `CreateTheme`, `CreateWebhook`, `DeleteAccessControlInvitations`, `DeleteAutomationRule`, `DeleteCondition`, `DeleteDiscountCode`, `DeleteForms`, `DeleteMessageTemplate`, `DeleteQuestion`, `DeleteSubmissions`, `DeleteTeamMember`, `DeleteThankYouPage`, `DeleteTheme`, `DeleteWebhook`, `DisableForms`, `DuplicateAutomationRule`, `DuplicateCondition`, `DuplicateQuestion`, `EnableForms`, `FavoriteForms`, `fetch`, `GetAccessControl`, `GetAttachment`, `GetAutomationRule`, `GetCondition`, `GetCustomDomain`, `GetDiscountCode`, `GetDiscountCodeReport`, `GetEmailNotification`, `GetFormAvailability`, `GetFormCounts`, `GetFormInsights`, `GetFormPrefilledLink`, `GetFormShareDetails`, `GetIpRestriction`, `GetNeetoChatSetting`, `GetPartialSubmissionsSetting`, `GetQuestion`, `GetSubmission`, `GetTeamMember`, `GetTemplate`, `GetTheme`, `GetTrackingCodes`, `GetUniqueSubmissionSetting`, `GetWebhook`, `ListAccessControlInvitations`, `ListApiKeys`, `ListAuditLogs`, `ListAutomationRules`, `ListConditions`, `ListCustomDomains`, `ListDeactivatedTeamMembers`, `ListDiscountCodeForms`, `ListDiscountCodeRedemptions`, `ListDiscountCodes`, `ListFormDiscountCodes`, `ListForms`, `ListMessageTemplates`, `ListOrganizationRoles`, `ListQuestionKinds`, `ListQuestions`, `ListSubmissions`, `ListTeamMembers`, `ListTemplates`, `ListThankYouPages`, `ListThemes`, `ListWebhooks`, `ListWorkspaces`, `PreviewForm`, `PublishForm`, `ReactivateTeamMember`, `RemoveCustomDomain`, `ReorderAutomationRules`, `ReorderConditions`, `ReorderQuestions`, `ReportFeedback`, `ResetForm`, `RevokeApiKey`, `search`, `SendFormEmailInvitations`, `SendSubmissionResponses`, `SendSubmissionsExport`, `SetFormTheme`, `TransferForms`, `UnarchiveForms`, `UnfavoriteForms`, `UpdateAccessControl`, `UpdateAutomationRule`, `UpdateCondition`, `UpdateDiscountCode`, `UpdateEmailNotification`, `UpdateForm`, `UpdateFormAvailability`, `UpdateFormDiscountCodes`, `UpdateFormPublicLink`, `UpdateMessageTemplate`, `UpdateNeetoChatSetting`, `UpdatePartialSubmissionsSetting`, `UpdateQuestion`, `UpdateTeamMember`, `UpdateThankYouPage`, `UpdateTheme`, `UpdateTrackingCodes`, `UpdateUniqueSubmissionSetting`, `UploadImage` |

## Docs

- Website: https://www.neeto.com/neetoform/mcp
- Server URL: https://connect.neetoform.com/mcp/messages

Logo is the NeetoForm logo from the vendor's plugin submission.

## License

MIT
