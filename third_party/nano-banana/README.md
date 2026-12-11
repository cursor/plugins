# Nano Banana

Generate or edit Nano Banana images with Ace Data Cloud and retrieve completed images by the original task ID.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Nano Banana**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Nano Banana → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin nano-banana` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/44fa6ed2-1ad1-4c7e-a8bd-30002728c0d1?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the nanobanana MCP tool nanobanana_generate_image for one image request. I checked the current Ace Data Cloud price and balance. Use model nano-banana-2-lite if this account offers it. Set resolution 1K, aspect_ratio 1:1, count 1. Set prompt to A teal ceramic cube on a plain cream background, studio product photograph, no text.. Submit at most once, keep the task ID, query it using nanobanana_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://nanobanana.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/nano-banana-image/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/44fa6ed2-1ad1-4c7e-a8bd-30002728c0d1?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
