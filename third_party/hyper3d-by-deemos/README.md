# Hyper3D

Cursor plugin that connects agents to [Hyper3D Rodin](https://hyper3d.ai), Deemos's AI 3D model generator, through Hyper3D's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Generate textured 3D models from a text prompt or reference images for games, film and animation, e-commerce, product design, AR/VR, 3D printing, and similar workflows. Hyper3D documents mesh controls, decomposing a model into parts with BANG, progress tracking, and export to common 3D formats such as GLB, FBX, OBJ, USDZ, and STL. The agent submits the request, follows the generation task, and returns a download link when the model is ready.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Hyper3D**.
3. Click **Install**, then complete the Hyper3D sign-in prompt, pick the workspace to bill, and confirm the authorization.

Or run `/add-plugin hyper3d-by-deemos` in chat.

## MCP

```json
{
  "mcpServers": {
    "hyper3d-by-deemos": {
      "type": "http",
      "url": "https://api.hyper3d.com/api/mcp"
    }
  }
}
```

Auth is OAuth 2.1 with PKCE (S256) and Dynamic Client Registration against Hyper3D's authorization server at `api.hyper3d.com/api/grant/oauth`. Cursor registers itself and prompts for Hyper3D sign-in when the plugin connects, so there is no API key or client ID to configure. The server requests the `rodin:generate` and `rodin:read` scopes. Each user signs in with their own Hyper3D account, and generation is billed to the workspace selected during sign-in.

## Before you connect

You need a Hyper3D account. Generation consumes the plan and credits of the workspace you select during sign-in; if you have several workspaces, choose the one you want to bill before confirming. Per-tier prices are on Hyper3D's [pricing page](https://hyper3d.ai/pricing) and can change independently of this plugin.

## What agents can do

| Area | Capabilities |
| --- | --- |
| Generate | Create a textured 3D model from a text prompt or from one or more reference images with Rodin |
| Control | Choose mesh settings and generation options, and decompose a model into separate parts with BANG |
| Track | Check the status of a generation task; generation is asynchronous and typically takes a few minutes |
| Export | Retrieve download links for the finished model in formats such as GLB, FBX, OBJ, USDZ, or STL |

The hosted server is the source of truth for tool names and schemas; Hyper3D's [MCP page](https://hyper3d.ai/features/mcp) describes the workflow. Hyper3D MCP generates models and returns the result; it does not drive Blender or other DCC tools. Use the [Rodin add-ons](https://docs.deemos.dev/addon) for that.

## Notes

- Generation is asynchronous. If no download link comes back, ask the agent to check the task status first, then confirm the workspace has enough credits before retrying.
- Each generation spends credits. Confirm tier and options before submitting large batches.
- Hyper3D's account-wide limit on concurrently running tasks also applies to tasks started from Cursor.
- API keys are only needed for Hyper3D's REST API; this plugin does not use one.
- Revoke access by disconnecting the plugin in Cursor, or from your Hyper3D account settings.

## Docs

- Hyper3D MCP: https://hyper3d.ai/features/mcp
- Hyper3D Rodin: https://hyper3d.ai
- API and generation docs: https://docs.hyper3d.ai/en
- Pricing: https://hyper3d.ai/pricing
- Server URL: https://api.hyper3d.com/api/mcp

Logo is Hyper3D's official Rodin mark, published on storage.deemos.dev.

## License

MIT
