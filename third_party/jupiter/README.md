# Jupiter Recipes

Cursor plugin that connects agents to [Jupiter Recipes](https://www.jupiter.shop/connect-ai) through Jupiter's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Finds recipes from food creators on Jupiter by dish, ingredient, diet, cuisine, or time, with the creator's cooking video. Sign in with your email to save recipes to a free Jupiter account.

## Install

Open Cursor Settings -> Plugins, search for **Jupiter Recipes**, and click **Install**. Or run:

```
/add-plugin jupiter
```

## MCP

```json
{
 "mcpServers": {
  "jupiter": {
   "type": "http",
   "url": "https://connect.jupiter.co/mcp"
  }
 }
}
```

Public recipe and creator search tools work without signing in. Saving and listing saved recipes uses OAuth 2.0 with dynamic client registration, so each person signs in with their own Jupiter account.

## What agents can do

| Tool | Description |
| --- | --- |
| `search_recipes` | Searches recipes published by food creators on Jupiter by dish or ingredient words, meal type, dish type, cuisine, diet, maximum total time, or creator. A creator search takes either creatorName (display name) or creator (known handle). A name without a unique exact match returns creatorMatches for clarification and no recipes. Use it when the user wants recipe ideas or something to cook; it does not cover restaurants, nutrition or medical advice, or recipes the user already wrote out. maxCookMinutes is the total time (prep plus cook): every result takes that many minutes or less, so 30 finds recipes under 30 minutes. Results are ranked by how well the title matches, favor recipes with a video, and mix creators; with no query it returns recent recipes. Returns up to 10 recipes by default. Set limit to 1-20 and keep it the same across pages. Up to 10 pages are available from the top 50 results. Each recipe includes the title, creator, total time, servings, a link to the creator's cooking video when there is one, the recipe link, and a Shop ingredients link when available. When cards are shown, links may be on the cards only. Set includeLinks to true for explicit text, accessibility or link requests. includeIngredientHighlights adds up to five ingredient names per recipe when available, a partial list. Cooking steps and quantities are not returned; they are on the recipe page. |
| `get_recipe` | Returns one Jupiter recipe's details by recipeId: creator, prep, cook and total time, servings, meal types, cuisine, dish type, dietary tags, ingredient names, a short summary, a link to the creator's cooking video when there is one, the recipe link, and a 'Shop ingredients' link when the recipe has ingredients. Jupiter chooses the retailer, the shopping list can include sponsored items, and opening the link does not place an order. Use it when the user picks a recipe from search_recipes or asks about one. Cooking steps are not returned; they are on the recipe page. The recipe card shows the photo and the ingredient amounts, which are not in the text. |
| `find_creators` | Looks up food creators on Jupiter by name. Use it for creator discovery, ambiguous names or a creator’s Jupiter page. Recipe searches accept creatorName directly. Returns up to 5 matching creators with their handle, recipe count, and Jupiter recipe site; their photos show in the creator card. search_recipes accepts a returned handle as creator to list that creator's recipes. |
| `save_recipe` | Saves a recipe by recipeId to the user's free Jupiter account, where it also appears in the Jupiter app. Use it when the user asks to save, bookmark, or keep a recipe. Saving a recipe that is already saved keeps it saved. unsave_recipe undoes it. Requires signing in to Jupiter. |
| `unsave_recipe` | Removes a recipe by recipeId from the user's saved recipes on Jupiter and in the Jupiter app. Use it when the user asks to unsave, remove, or forget a saved recipe; list_saved_recipes returns the recipeId. The recipe itself stays on Jupiter and can be saved again. Requires signing in to Jupiter. |
| `list_saved_recipes` | Lists the recipes the user saved on Jupiter, newest first, with Shop ingredients links when available, 10 per page; page returns older ones. Use it when the user asks what they saved, or to find a recipeId for unsave_recipe. Requires signing in to Jupiter. |

## Docs

- Website: https://www.jupiter.shop/connect-ai
- MCP server: https://connect.jupiter.co/mcp

Logo is the Jupiter logo from the vendor's plugin submission.

## License

MIT