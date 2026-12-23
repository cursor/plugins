# HypeWave

Cursor plugin that connects agents to [HypeWave](https://hypewave.ai) through HypeWave's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Generate and edit AI images, videos, 3D assets, speech, sound effects, and music across top creative models from one credit balance. Includes 14 MCP tools for browsing models, previewing exact credit prices before spending, uploading reference images, running generations, and tracking jobs synced with your Hypewave workspace.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **HypeWave**.
3. Click **Install**, then complete the HypeWave sign-in prompt.

Or run `/add-plugin hypewave` in chat.

## MCP

```json
{
  "mcpServers": {
    "hypewave": {
      "type": "http",
      "url": "https://hypewave.ai/api/mcp"
    }
  }
}
```

HypeWave supports OAuth with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own account.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_models` | Find a model: lists every available model with its id, maker, modality, tier, description, and default credit price. Use it first when the user has not named a model. |
| `get_model` | Read one model by id: its default price and the params it accepts (aspect ratios, durations, resolutions, qualities, audio, reference images, lyrics, and for voice models the voices and languages). |
| `quote_generation` | Estimate the workspace credits needed for a generation with these parameters and check whether the workspace can run the selected model. Read-only: does not start a generation or deduct credits. |
| `get_credits` | Read the workspace's credit balance (plan, top-up, and adjustment credits), plan, whether it can generate, hourly and per-minute limits, and this connection's daily credit limit and usage today. |
| `generate_image` | Generate or edit an image with an image model (list_models with modality image). To edit or restyle a picture, pass its asset id from upload_reference as params.reference_asset_id. For video use generate_video. Spends credits. |
| `generate_video` | Generate a video clip with a video model (list_models with modality video). To animate a picture, pass its asset id from upload_reference as params.reference_asset_id. |
| `generate_audio` | Generate a song, instrumental, or sound effect with a music or sound-effects model (list_models with modality audio). For spoken words or narration use generate_speech instead. Spends credits. |
| `generate_speech` | Turn a script into spoken audio with a voice model (list_models with modality audio, then get_model for its voices and languages). Use it for voice-overs and narration; for music or sound effects use generate_audio. |
| `generate_3d` | Generate a 3D asset with a 3D model (list_models with modality 3d). Image-to-3D models need params.reference_asset_id from upload_reference and no prompt; text-to-3D models need a prompt. Spends credits. |
| `get_generation` | Check one generation by id and get its result. Use it after every generate_* call: set wait_seconds (up to 25) to hold until it finishes, and call again until status is succeeded, failed, or canceled. |
| `list_generations` | List this workspace's generations, newest first, including ones made in the app, filtered by modality or status and paged with cursor. Use it to find earlier results or a generation id. |
| `cancel_generation` | Stop a queued or running generation and refund its credits. Use it when the user changes their mind or a job was started by mistake. A finished generation is returned unchanged and nothing is refunded. Free. |
| `upload_reference` | Add an image to use as a reference (params.reference_asset_id) for editing, image-to-video, or image-to-3D. Send exactly one of generation_id, url, or data_base64. Prefer generation_id to reuse a Hypewave result. |
| `list_assets` | List reference files this workspace uploaded or saved, newest first. Use it to reuse an earlier upload: pass its id as params.reference_asset_id. To add a new image, use upload_reference. Generation results are not here. |
| `list_canvases` | List this workspace's canvases (boards), most recently changed first, with node and edge counts and the link to open each one. Filter by name with query. Use get_canvas to read one. Free. |
| `get_canvas` | Read one canvas. mode summary (default) gives its rev, counts by node type, every frame, text, note, and emoji node in full (the sections and labels), and a compact page of media nodes. |
| `create_canvas` | Create a new canvas (board) in the workspace, optionally with up to 100 nodes and their edges, in one call. Nodes take the same fields as canvas_add_nodes. Returns the id, rev, and the url that opens it in Hypewave. Free. |
| `update_canvas` | Rename a canvas and/or set where it opens (viewport). To change nodes use canvas_add_nodes, canvas_update_nodes, canvas_delete_nodes, or canvas_manage_edges. Free. |
| `delete_canvas` | Delete a canvas for good. The files on it stay in the Library. Free. |
| `canvas_add_nodes` | Add 1 to 100 nodes, and optional edges, to a canvas in one save. Use frame nodes (with title) as labeled sections and text or note nodes as labels; place every node with x, y, width, and height in board pixels. |
| `canvas_update_nodes` | Move, resize, restack, or edit up to 500 existing nodes in one save: x, y, width, height, zIndex, and the content fields that fit each type (text, title, color, font settings, emoji, alt). |
| `canvas_delete_nodes` | Remove nodes from a canvas in one save, along with every edge that touches them. Ids that are not on the canvas are listed in not_found. Files stay in the Library. Free. |
| `canvas_manage_edges` | Add and/or remove edges (connections between nodes) in one save. Removals happen first. An edge that already links the same two nodes is skipped. Free. |
| `get_asset` | Read one file in this workspace's Library by id: its kind, type, size, and links. Use list_assets to find ids. Free. |
| `delete_asset` | Delete an uploaded file from this workspace's Library. Only uploads can be deleted here; generation results go with delete_generation. Canvas nodes that showed it lose their picture. Free. |
| `import_asset_from_url` | Download an image, video, or audio file from a public https URL into this workspace's Library and return its asset id, type, size, and pixel size. Private and internal addresses are refused. |
| `delete_generation` | Delete a generation and its files from this workspace for good. One that is still queued or running is canceled first and its credits refunded. Free. |
| `list_characters` | List the characters saved in Library > References: their @handle, photos by variant, cover, and prompt description. Free. |
| `create_character` | Save a character in Library > References from up to 4 image asset ids of this workspace (import_asset_from_url or upload_reference first). Its @handle must be unique. Free. |
| `update_character` | Change a character's handle, name, cover, gender, voice, prompt description, or variants (up to 12; sending variants replaces them all). Free. |
| `delete_character` | Delete a character from Library > References. Its photos stay in the Library. Free. |
| `list_color_palettes` | List the color palettes saved in Library > References. Free. |
| `create_color_palette` | Save a named palette of 1 to 8 #RRGGBB colors in Library > References. Free. |
| `update_color_palette` | Rename a palette and/or replace its colors. Free. |
| `delete_color_palette` | Delete a color palette from Library > References. Free. |
| `list_brand_kits` | List the brand kits saved in Library > References: logo, colors, fonts, images, website, and guidelines. Free. |
| `create_brand_kit` | Save a brand kit in Library > References. Logo and images are image asset ids from this workspace. Free. |
| `update_brand_kit` | Change any field of a brand kit. Lists you send replace the stored ones. Free. |
| `delete_brand_kit` | Delete a brand kit from Library > References. Its files stay in the Library. Free. |
| `list_chats` | List this workspace's Hypewave Chat conversations, most recent first. Use get_chat to read one. Free. |
| `get_chat` | Read one chat conversation and its messages, oldest first. limit keeps only the newest messages. Free. |
| `create_chat` | Start an empty Hypewave Chat conversation, optionally with a title and a chat model. Then send_chat_message to talk in it. Free. |
| `send_chat_message` | Send a message in a Hypewave Chat conversation and wait for the full reply. Spends credits by the tokens used, like Chat in the app. Optional image_asset_ids attach workspace images. |
| `delete_chat` | Delete a chat conversation and its messages for good. Free. |
| `list_studio_apps` | List this workspace's App Studio apps and websites, most recently changed first, with their published links. Free. |
| `get_studio_app` | Read one App Studio app: title, slug, model, publish state and link, and with include_html its current HTML document and the build conversation. Free. |
| `create_studio_app` | Create an App Studio app or website. Send html to set its page right away (a full document with `<!DOCTYPE html>`, `<html>`, and `<body>`), or template_id to start from a template. It opens in App Studio for further edits. Free. |
| `update_studio_app` | Rename an App Studio app, replace its HTML document (kept as a new version you can restore in App Studio), or change its model. A published app stays at its old version until publish_studio_app. Free. |
| `publish_studio_app` | Publish the app's current HTML to its public link, or update the published copy. Returns the public url. Free. |
| `delete_studio_app` | Delete an App Studio app, its versions, and its published copy for good. Free. |
| `list_workflows` | List the multi-step workflow templates (such as product shots or music videos): their id, inputs, steps, and models. Run one with run_workflow. Free. |
| `run_workflow` | Start a workflow from list_workflows with its inputs (image and video inputs are asset ids from this workspace). Spends the credits of each model step, held when the step starts and refunded if it fails. |
| `list_workflow_runs` | List this workspace's recent workflow runs, newest first, optionally for one workflow. Free. |
| `get_workflow_run` | Read one workflow run with every step's status, credits, and outputs (asset ids, generation ids, and links). Call it again until status is succeeded, failed, or canceled. Free. |
| `get_account` | Read the workspace: name, plan, credit balance, limits, this connection's scopes, and credit usage over a period grouped by day, model, credential, or channel. For only the balance, get_credits is shorter. Free. |

## Docs

- Website: https://hypewave.ai
- Server URL: https://hypewave.ai/api/mcp

Logo is the HypeWave logo from the vendor's plugin submission.

## License

MIT
