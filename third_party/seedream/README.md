# Seedream

Generate Seedream images and retrieve the finished image.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Seedream**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Seedream → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin seedream` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/a0a296f0-22de-422b-943d-1c623a73b8dd?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the seedream MCP tool seedream_generate_image for one image request. I checked the current Ace Data Cloud price and balance. Use model doubao-seedream-5-0-lite-260128 if this account offers it. Set size 2K, watermark false. Set prompt to A single teal ceramic cube on a cream background, studio product photograph, no text.. Submit at most once, keep the task ID, query it using seedream_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://seedream.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/seedream-image/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/a0a296f0-22de-422b-943d-1c623a73b8dd?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
