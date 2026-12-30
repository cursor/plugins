# Peasy

Cursor plugin that connects agents to [Peasy](https://peasyos.com) through Peasy's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask Peasy helps CPG teams work with inventory, orders, and bills. Look up records with links back to Peasy, stage supported imports for review, or preview and apply changes after explicit approval.

## Install

In Cursor, open **Settings -> Plugins**, search for **Peasy**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin peasy
```

## MCP

```json
{
  "mcpServers": {
    "peasy": {
      "type": "http",
      "url": "https://easy.peasyos.com/api/mcp"
    }
  }
}
```

Peasy supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Peasy account.

## What agents can do

| Tool |
| --- |
| `analyzeSourceCsv` |
| `checkItemSetup` |
| `exportTemplateRecipesCsv` |
| `getBillDetails` |
| `getBills` |
| `getBusinessOverview` |
| `getCatalogPrices` |
| `getCategoryList` |
| `getCustomerInfo` |
| `getCustomers` |
| `getInventoryHistory` |
| `getInventoryLevels` |
| `getInvoiceDetails` |
| `getInvoicePaymentReadiness` |
| `getInvoices` |
| `getItemCostBreakdown` |
| `getItemDetails` |
| `getItems` |
| `getItemUsage` |
| `getLocationInventory` |
| `getLocations` |
| `getLotDetails` |
| `getLots` |
| `getOrderDetails` |
| `getOrderInvoiceSummary` |
| `getPaymentDetails` |
| `getPayments` |
| `getPaymentSetupStatus` |
| `getPayoutStatus` |
| `getQuickBooksSyncStatus` |
| `getReceiptDetails` |
| `getReceivingHistory` |
| `getRecentEntityActivity` |
| `getRecentEntityErrors` |
| `getRecentOrders` |
| `getRestockPointRecommendations` |
| `getRfqDetails` |
| `getRfqs` |
| `getSalesOrdersForInvoicing` |
| `getSalesSummary` |
| `getShopifyConnectionStatus` |
| `getSourceImportRun` |
| `getSourceImportRuns` |
| `getStorefrontLink` |
| `getTaskDetails` |
| `getTasks` |
| `getTemplateDetails` |
| `getTemplates` |
| `getTransferOrderDetails` |
| `getTransferOrders` |
| `getVendorInfo` |
| `getVendorPaymentStatus` |
| `getVendors` |
| `getWalletBalance` |
| `getWhatsNext` |
| `getWorkOrderDetails` |
| `getWorkOrders` |
| `listInboxEmails` |
| `resolveRecords` |
| `searchItems` |
| `searchVideos` |
| `suggestJourneyChain` |

## Docs

- Website: https://peasyos.com
- MCP Server: https://easy.peasyos.com/api/mcp

Logo is the Peasy logo from the vendor's plugin submission.

## License

MIT
