# Improvado

Cursor plugin that connects agents to [Improvado](https://improvado.io), the marketing data platform, through Improvado's official hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Explore marketing data across channels in your authorized Improvado workspace: run live Discovery API requests against connected ad platforms and analytics tools, query the workspace's ClickHouse warehouse and downstream destinations, list and manage extracts, loads, and custom pipelines, set up Marketing Data Governance rules, work with AI Recipes, and build dashboards, visualizations, and reports. Available actions depend on your subscription, workspace permissions, and enabled features.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Improvado**.
3. Click **Install**, then complete the Improvado sign-in prompt and authorize access to your workspace.

Or run `/add-plugin improvado` in chat.

In Grok Bot, open **Settings → Plugins**, install **Improvado**, and complete the same Improvado sign-in.

## MCP

```json
{
  "mcpServers": {
    "improvado": {
      "type": "http",
      "url": "https://report.improvado.io/experimental/agent/api/mcp-customer/v1/invoke",
      "placement": "server"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Improvado's authorization server at `report.improvado.io` (scope `mcp:customer`). Discovery is at `report.improvado.io/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`; sign-in is on `report.improvado.io`. Cursor registers itself and prompts for Improvado sign-in when the plugin connects, so there is no API key or client ID to configure. Each user signs in with their own Improvado account, and the connection has the same access as that user in the workspaces they can reach.

`"placement": "server"` makes Grok Bot dial the server through the hosted MCP path. Improvado's registration endpoint accepts the `cursor://`, `https://www.cursor.com`, and loopback Cursor callbacks but rejects the `grokbot://` scheme.

The endpoint path contains `experimental`; this is the URL Improvado publishes in its MCP setup guide for standard accounts. If your company uses a custom Improvado domain, Improvado's guide says to replace `report.improvado.io` with that domain, which this plugin does not do; use a manual MCP entry in that case.

## Before you connect

You need an active Improvado account with access to the workspace you want to use. Accounts are created on the host where they live; new accounts cannot be created on `report.improvado.io` (sign up on [ai.improvado.io](https://ai.improvado.io) instead, and note an account works only on the host where it was created). What the agent can read and change follows your Improvado user's permissions, subscription, and enabled features.

## What agents can do

| Area | Tools |
| --- | --- |
| Data query & visualization | `clickhouseTool`, `queryDestinationTool`, `visualizationTool`, `heatmapVisualizationTool`, `sendEmailTool` |
| Discovery API (live platform access) | `discoveryListDataSourcesTool`, `discoveryListConnectorsTool`, `discoveryListAccountsTool`, `discoveryRequestTool`, `discoveryWebSearchTool` |
| Connections & accounts | `getConnectionsTool`, `getConnectionAccountsTool`, `getDestinationConnectionsTool`, `getManagedConnectionCredentialsTool` (metadata only, never raw secrets) |
| Extracts | `createExtractTool`, `updateExtractTool`, `getExtractByIdTool`, `getExtractTemplatesTool`, `getExtractTemplateByIdTool`, `listAllExtractsTool`, `pauseExtractTool`, `unpauseExtractTool`, `discoverFileFieldsTool`, `bulkRunExtractsTool`, `bulkPauseExtractsTool`, `bulkUnpauseExtractsTool`, `previewBulkEditExtractsTool`, `bulkEditExtractsTool`, `getExtractionBulkTaskTool` |
| Loads & runs | `createLoadTool`, `updateLoadTool`, `getLoadTool`, `getLoadsTool`, `listLoadsTool`, `deleteLoadTool`, `pauseLoadTool`, `unpauseLoadTool`, `runLoadTool`, `getPipelineRunsTool`, `getPipelineRunResultTool`, `generateFlatDataSampleTool` |
| Custom pipelines | `createCustomPipelineTool`, `updateCustomPipelineTool`, `deleteCustomPipelineTool`, `listCustomPipelinesTool`, `executeCustomPipelineTool`, `runCustomPipelineCodeTool` |
| Marketing Data Governance & flat files | `createMdgViewTool`, `getMdgRuleLibraryExampleTool`, `testMdgNotificationTool`, `previewEmailImportAddressTool`, `uploadFlatDataFileTool`, `uploadNewFileToExtractTool`, `createFlatDataExtractTool` |
| AI Recipes & automations | `createRecipeTool`, `updateRecipeTool`, `getRecipeTool`, `getRecipeTemplatesTool`, `createRecipeStepTool`, `getRecipeStepTool`, `listRecipesTool`, `activateRecipeTool`, `nameRecipeTool`, `createLesIntegrationChatTool`, `createAgentAutomationTool`, `getAgentAutomationsTool`, `deleteAgentAutomationTool` |
| Dashboards & documents | `getDashboardTool`, `listDashboardsTool`, `getCustomDashboardsAndDecksPromptTool`, `createDocument`, `editDocument`, `getDocument`, `deleteDocument`, `listDocuments` |
| Chat history, docs & tables | `findChat`, `getChat`, `documentationTool`, `retrieveDocumentationTool`, `listDataTablesTool` |
| Workspaces | `getCurrentWorkspaceTool`, `switchWorkspaceTool`, `getWorkspacesTool` |
| MCP passthrough | `mcpListToolsTool`, `mcpCallToolTool`, `mcpListResourcesTool`, `mcpReadResourceTool` |

Improvado's setup guide lists 84 tools at the time of writing. The hosted server is the source of truth for tool names and schemas; see the [MCP Tool Reference](https://improvado.io/docs-section-topic/improvado-mcp-text) for the current list. Call `getCurrentWorkspaceTool` as a read-only smoke test after connecting; it returns the agency and workspace the connection is scoped to.

## Notes

- Have the agent call `getCurrentWorkspaceTool` and `discoveryListDataSourcesTool` at the start of a session so it knows which workspace it is in and which sources are connected. Use `switchWorkspaceTool` to change workspace within the agencies your account can reach.
- `discoveryRequestTool` runs live queries against platform APIs (for example Google Ads GAQL or Meta) and so reflects today's data, while `clickhouseTool` queries data already extracted into the workspace warehouse.
- Extract, load, pipeline, recipe, and document tools change real workspace configuration. `deleteLoadTool`, `deleteCustomPipelineTool`, `deleteAgentAutomationTool`, and `deleteDocument` are permanent, and `bulkEditExtractsTool` changes many extracts in one request; preview with `previewBulkEditExtractsTool` first and review what the agent proposes before confirming.
- `sendEmailTool` sends real email with reports and visualizations; confirm recipients before approving.
- Scheduled extracts count against your plan's row contract; Improvado positions Discovery API requests as a way to query live data without adding extraction volume.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Improvado MCP setup guide and tool reference: https://improvado.io/docs-section-topic/improvado-mcp-text
- Improvado agentic frameworks and skills (includes a connection guide): https://github.com/tekliner/improvado-agentic-frameworks-and-skills
- Server URL: https://report.improvado.io/experimental/agent/api/mcp-customer/v1/invoke

Logo is Improvado's official "im" app mark, from the `tekliner/improvado-agentic-frameworks-and-skills` repository.

## License

MIT
