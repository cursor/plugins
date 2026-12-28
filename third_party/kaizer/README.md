# Kaizer

Cursor plugin that connects agents to [Kaizer](https://kaizer.app/mcp) through Kaizer's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Kaizer is the all-in-one platform for fitness businesses: gyms, CrossFit boxes, pilates and yoga studios, and personal trainers. The Kaizer MCP server lets a signed-in trainer or gym staff member work on their members and clients from the assistant: look up a client and review their profile, routines, workout history and payments; generate and edit training routines with AI; manage classes, calendar and check-ins; and send chat messages, routines and payment reminders. It reads and writes only the data of the signed-in Kaizer account (OAuth).

## Install

In Cursor, open **Settings -> Plugins**, search for **Kaizer**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin kaizer`.

## MCP

```json
{
  "mcpServers": {
    "kaizer": {
      "type": "http",
      "url": "https://mcp.kaizer.app/api/mcp"
    }
  }
}
```

Kaizer supports OAuth 2.1 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `addCalendarEventAttendee` | addCalendarEventAttendee |
| `addClient` | addClient |
| `addClientNote` | addClientNote |
| `archiveRoutine` | archiveRoutine |
| `assignPaymentPlan` | assignPaymentPlan |
| `assignPlanificationToClient` | assignPlanificationToClient |
| `cancelCalendarEventAttendee` | cancelCalendarEventAttendee |
| `createCalendarEvent` | createCalendarEvent |
| `createExercise` | createExercise |
| `createReminder` | createReminder |
| `createTest` | createTest |
| `deleteCalendarEvent` | deleteCalendarEvent |
| `deletePaymentPlan` | deletePaymentPlan |
| `deletePlanification` | deletePlanification |
| `findClientByName` | findClientByName |
| `findPlanificationByName` | findPlanificationByName |
| `findRoutineByNameAndClientId` | findRoutineByNameAndClientId |
| `getCalendarEventAttendees` | getCalendarEventAttendees |
| `getClientAnalytics` | getClientAnalytics |
| `getClientCharges` | getClientCharges |
| `getClientChatMessages` | getClientChatMessages |
| `getClientDetails` | getClientDetails |
| `getClientExerciseAnalytics` | getClientExerciseAnalytics |
| `getClientFormResponses` | getClientFormResponses |
| `getClientInstallments` | getClientInstallments |
| `getClientLastExerciseSets` | getClientLastExerciseSets |
| `getClientOverview` | getClientOverview |
| `getClientPaymentLinks` | getClientPaymentLinks |
| `getClientPayments` | getClientPayments |
| `getClientRoutines` | getClientRoutines |
| `getClientsTrainingStatus` | getClientsTrainingStatus |
| `getClientTests` | getClientTests |
| `getClientTrainingStatus` | getClientTrainingStatus |
| `getClientWeightHistory` | getClientWeightHistory |
| `getClientWorkoutHistory` | getClientWorkoutHistory |
| `getMyProfile` | getMyProfile |
| `getOneRmPercentageWeight` | getOneRmPercentageWeight |
| `getPaymentAccount` | getPaymentAccount |
| `getPlanificationDetails` | getPlanificationDetails |
| `getPlanifications` | getPlanifications |
| `getReminders` | getReminders |
| `getRoutineDetails` | getRoutineDetails |
| `getTrainerCalendar` | getTrainerCalendar |
| `getTrainerClients` | getTrainerClients |
| `getTrainerMetrics` | getTrainerMetrics |
| `getTrainerRatings` | getTrainerRatings |
| `getWeightSuggestion` | getWeightSuggestion |
| `getWorkoutBySession` | getWorkoutBySession |
| `listPaymentPlans` | listPaymentPlans |
| `listTags` | listTags |
| `listTests` | listTests |
| `logClientInjury` | logClientInjury |
| `logClientTestValue` | logClientTestValue |
| `recordClientPayment` | recordClientPayment |
| `requestNutritionPlanEdit` | requestNutritionPlanEdit |
| `requestNutritionPlanGeneration` | requestNutritionPlanGeneration |
| `requestPlanificationGeneration` | requestPlanificationGeneration |
| `requestRoutineEdit` | requestRoutineEdit |
| `requestRoutineFromExisting` | requestRoutineFromExisting |
| `requestRoutineGeneration` | requestRoutineGeneration |
| `searchExercises` | searchExercises |
| `sendChatMessageToClient` | sendChatMessageToClient |
| `sendPaymentReminder` | sendPaymentReminder |
| `sendRoutineToClient` | sendRoutineToClient |
| `setClientExerciseOneRm` | setClientExerciseOneRm |
| `syncPlanification` | syncPlanification |
| `undoWorkout` | undoWorkout |
| `updateCalendarEvent` | updateCalendarEvent |
| `updateClientProfile` | updateClientProfile |
| `updateExercise` | updateExercise |
| `updateExerciseForSingleSession` | updateExerciseForSingleSession |
| `updatePlanification` | updatePlanification |

## Docs

- Website: https://kaizer.app/mcp
- MCP Server: https://mcp.kaizer.app/api/mcp

Logo is the Kaizer logo from the vendor's plugin submission.

## License

MIT
