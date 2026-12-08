# Fish Audio

Generate Fish Audio speech and retrieve the finished audio.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Fish Audio**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Fish Audio → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin fish` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/caf99abc-ddcf-4714-b2a5-862d9b469509?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the fish MCP tool fish_generate_audio for one audio request. I checked the current Ace Data Cloud price and balance. Use model s2-pro if this account offers it. Set format mp3, async true. Set text to Hello. This is a short Ace Data Cloud Grok Build test.. Submit at most once, keep the task ID, query it using fish_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://fish.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/fish-audio/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/caf99abc-ddcf-4714-b2a5-862d9b469509?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
