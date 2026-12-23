# Raspberry AI

Cursor plugin that connects agents to [Raspberry AI](https://www.raspberry.ai/) through Raspberry AI's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Raspberry AI is a design platform for fashion and apparel teams. This plugin lets you work in your Raspberry workspace from chat: turn a sketch into a realistic render, create product and lifestyle images, turn an on-model photo into an off-body garment image, make a flat 2D sketch, or edit an image with a prompt.

## Install

Open Cursor Settings -> Plugins, search for **Raspberry AI**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin raspberry-ai`.

## MCP

```json
{
  "mcpServers": {
    "raspberry-ai": {
      "type": "http",
      "url": "https://api.useraspberry.com/mcp"
    }
  }
}
```

Raspberry AI supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Raspberry AI account.

## What agents can do

### Workspace & Credits

| Tool | Description |
| --- | --- |
| `connection__check` | Check the connected Raspberry AI workspace and token. |
| `credits__list_transactions` | List credit transactions for the workspace. |

### Image Generation & Estimates

| Tool | Description |
| --- | --- |
| `generations__create_2d_sketch` | Create a flat 2D sketch generation. |
| `generations__create_lifestyle` | Create a lifestyle image generation. |
| `generations__create_off_body` | Create an off-body garment image from an on-model photo. |
| `generations__create_product` | Create a product image generation. |
| `generations__create_prompt_ai` | Edit or generate an image from a prompt. |
| `generations__create_sketch_to_render` | Turn a sketch into a realistic render. |
| `generations__detect_off_body_garments` | Detect garments for off-body generation. |
| `generations__estimate_2d_sketch` | Estimate credits for a 2D sketch generation. |
| `generations__estimate_lifestyle` | Estimate credits for a lifestyle image generation. |
| `generations__estimate_off_body` | Estimate credits for an off-body garment generation. |
| `generations__estimate_product` | Estimate credits for a product image generation. |
| `generations__estimate_prompt_ai` | Estimate credits for a prompt AI generation. |
| `generations__estimate_sketch_to_render` | Estimate credits for a sketch-to-render generation. |
| `generations__get` | Get details for a specific generation. |
| `generations__list` | List recent generations in the workspace. |
| `generations__delete` | Delete a generation. |
| `generations__upload_image` | Upload an image for use in generations. |

### Jobs & Library

| Tool | Description |
| --- | --- |
| `jobs__get` | Get status and output for a generation job. |
| `jobs__list` | List generation jobs. |
| `jobs__cancel` | Cancel a running job. |
| `library__create_folder` | Create a folder in the library. |
| `library__delete_items` | Delete items from the library. |
| `library__get_files` | Get files from the library. |
| `library__list_items` | List items in the library. |
| `library__list_shared_items` | List shared items in the library. |
| `library__move_items` | Move items between library folders. |
| `library__rename_item` | Rename an item in the library. |
| `library__save_generation` | Save a generation to the library. |
| `library__search` | Search items in the library. |
| `library__share_items` | Share items from the library. |

## Docs

- Website: https://www.raspberry.ai/
- MCP server: `https://api.useraspberry.com/mcp`

Logo is the Raspberry AI logo from the vendor's plugin submission.

## License

MIT
