# Seedance

Generate Seedance text-to-video or image-to-video with Ace Data Cloud and retrieve completed videos by task ID.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Seedance**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Seedance → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin seedance` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/762c5fd0-a81e-4c59-b9fe-16bcffad7d4a?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the seedance MCP tool seedance_generate_video for one video request. I checked the current Ace Data Cloud price and balance. Use model doubao-seedance-2-0-mini-260615 if this account offers it. Set duration 4 seconds, resolution 480p, ratio 16:9, generate_audio false. Set prompt to A teal paper cube slowly rotates on a cream studio background. Static camera, no text.. Submit at most once, keep the task ID, query it using seedance_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://seedance.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/seedance-video/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/762c5fd0-a81e-4c59-b9fe-16bcffad7d4a?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
