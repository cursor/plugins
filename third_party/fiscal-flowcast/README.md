# Fiscal Flowcast

Cursor plugin that connects agents to [Fiscal Flowcast](https://fiscalflowcast.com) through Fiscal Flowcast's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Cash-flow, net-worth, bills and what-if forecasts from your own Fiscal Flowcast books. It can also draft changes you approve, like a new bill or goal.

## Install

Open Cursor Settings -> Plugins, search for **Fiscal Flowcast**, click **Install**, and complete the sign-in prompt. Or run:

```
/add-plugin fiscal-flowcast
```

## MCP

```json
{
  "mcpServers": {
    "fiscal-flowcast": {
      "type": "http",
      "url": "https://api.fiscalflowcast.com/mcp"
    }
  }
}
```

Fiscal Flowcast requires OAuth sign-in with a Fiscal Flowcast account.

Access is read-only by default. You can opt in to drafting changes to your own records. Drafted changes wait for your approval unless you turn on auto mode.

## What agents can do

| Tool | Description |
| --- | --- |
| `ffAccountStatus` | Check what your plan includes and when your data last synced. |
| `listEntities` | List your personal and business books. |
| `listAccounts` | List accounts in a book with their current balances. |
| `netWorthBrief` | Show your net worth, assets, and liabilities, with an optional comparison to a past date. |
| `netWorthHistoryBrief` | Show how your net worth has changed over time. |
| `safeToSpendBrief` | Estimate how much you can safely spend before your next payday. |
| `upcomingBillsBrief` | List recurring bills coming due soon. |
| `paydayHorizonBrief` | Check whether your cash covers bills until your next payday. |
| `entityRunway` | Estimate how long cash lasts in one book at the current pace. |
| `combinedCashRunway` | Estimate how long cash lasts across your books combined. |
| `cashFlowPreview` | Preview scheduled income, expenses, and an estimated running balance over a date range. |
| `whatIfDeltaBrief` | See how a change in income or spending would affect your runway. |
| `affordabilityBrief` | Check whether a monthly or one-time cost fits your cash flow. |
| `listForecastScenarios` | List your saved forecast scenarios. |
| `compareForecastScenariosBrief` | Compare two saved forecast scenarios. |
| `spendingTrends` | Show monthly spending trends and totals by category. |
| `merchantSpendBrief` | Show how much you spend at each merchant. |
| `insightsAnomaliesBrief` | Flag unusual spending and show a financial health score. |
| `goalProgressBrief` | Show progress toward your savings and payoff goals. |
| `goalPacingBrief` | Estimate when you will reach each goal at your current pace. |
| `accountForecastBrief` | Project an account's balance up to 60 months ahead. |
| `listDrafts` | List your drafted changes and their status. |
| `listCategories` | List the categories in a book. |
| `listRecurringItems` | List recurring bills and income in a book. |
| `listGoals` | List the goals in a book. |
| `proposeCreateEntity` | Draft a new personal or business book. |
| `proposeCreateAccount` | Draft a new manually tracked account. |
| `proposeUpdateAccountBalance` | Draft a balance update for a manual account. |
| `proposeCreateTransaction` | Draft a one-time expense, income, or transfer. |
| `proposeCreateRecurring` | Draft a recurring bill or income. |
| `proposeCreateGoal` | Draft a new savings goal. |
| `proposeCreateGoalContribution` | Draft a contribution toward an existing goal. |
| `proposeCreateCategory` | Draft a new category. |
| `proposeCreateRule` | Draft a rule that categorizes transactions by keyword. |
| `proposeCreateBudget` | Draft a new budget. |
| `proposeCreateBudgetFromSpend` | Draft a budget based on recent spending. |
| `proposeUpdateBudgetItems` | Draft changes to budget category amounts. |
| `proposeApplyBudgetAllocation` | Draft applying an existing income allocation rule to your budget. |
| `proposeCreateLoan` | Draft a new loan, such as a mortgage or car loan. |
| `proposeCreateProperty` | Draft a home or other property to track. |
| `proposeSaveScenario` | Draft saving a what-if as a named forecast scenario. |

## Docs

- Website: https://fiscalflowcast.com
- MCP server: https://api.fiscalflowcast.com/mcp

Logo is the Fiscal Flowcast logo provided by Fiscal Flowcast.

## License

MIT
