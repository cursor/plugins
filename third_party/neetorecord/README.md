# NeetoRecord

Cursor plugin that connects agents to [NeetoRecord](https://www.neeto.com/neetorecord/mcp) through NeetoRecord's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Find the moment something was said, summarize recordings without watching them, and organize your library by asking your AI assistant.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **NeetoRecord**.
3. Click **Install**, then complete the NeetoRecord sign-in prompt.

Or run `/add-plugin neetorecord` in chat.

## MCP

```json
{
  "mcpServers": {
    "neetorecord": {
      "type": "http",
      "url": "https://connect.neetorecord.com/mcp/messages"
    }
  }
}
```

Auth is OAuth through NeetoRecord sign-in. NeetoRecord supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own NeetoRecord account.

## What agents can do

| Category | Tools |
| --- | --- |
| Tools | `CompleteRecordingUpload`, `CreateCta`, `CreateFolder`, `CreateRecordingRequest`, `CreateRecordingUpload`, `CreateTeamMember`, `DeleteRecording`, `DeleteTeamMember`, `fetch`, `GetActionItems`, `GetChapters`, `GetChapterStatus`, `GetDownloadUrl`, `GetEmbedCode`, `GetMyLimits`, `GetOrganizationLimits`, `GetPublicChapters`, `GetPublicDownloadUrl`, `GetPublicEmbedCode`, `GetPublicRecordingDetails`, `GetPublicScreenshot`, `GetPublicShareLink`, `GetPublicTranscript`, `GetRecording`, `GetRecordingAnalytics`, `GetRecordingProcessingStatus`, `GetScreenshot`, `GetShareLink`, `GetSharingSettings`, `GetTeamMember`, `GetTranscript`, `GetTranscriptStatus`, `ListCtas`, `ListDeletedRecordings`, `ListFolders`, `ListRecordings`, `ListTags`, `ListTeamMembers`, `ListWorkspaces`, `MoveRecordingToFolder`, `ReportFeedback`, `search`, `SearchRecordingsByTitle`, `SearchRecordingsByTranscript`, `TriggerActionItemsGeneration`, `TriggerChapterGeneration`, `TriggerMp4Generation`, `TriggerTranscriptGeneration`, `UpdateRecording`, `UpdateTeamMember` |

## Docs

- Website: https://www.neeto.com/neetorecord/mcp
- Server URL: https://connect.neetorecord.com/mcp/messages

Logo is the NeetoRecord logo from the vendor's plugin submission.

## License

MIT
