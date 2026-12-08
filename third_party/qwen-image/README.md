# Qwen Image

Generate or edit Qwen Image pictures through Ace Data Cloud and retrieve completed results.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Qwen Image**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Qwen Image → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin qwen-image` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/9a33d10b-9f5d-438f-9701-c34906a2d891?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the Qwen Image plugin to make one 1024×1024 image of a single blue paper sphere on a cream background, as a clean studio product photograph with no text. Check `qwen_image_list_models`; use `qwen-image-3.0`, `n: 1`, and `watermark: false` if available to this account. Call `qwen_image_generate` only once, save its task ID, then use `qwen_image_get_task` with the same ID until `finished_at` is non-null. A `response.success: false` while `finished_at` is null is still pending; do not generate again to poll. On completion, open the returned HTTPS image URL and tell me the original task ID. If it is still pending, give me that ID so I can resume.

## MCP

Hosted endpoint `https://qwen-image.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/qwen-image/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/9a33d10b-9f5d-438f-9701-c34906a2d891?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
