# HappyHorse

Generate or edit HappyHorse videos with Ace Data Cloud; retrieve the completed result using the same task ID.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **HappyHorse**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → HappyHorse → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin happyhorse` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/9cd79226-f638-4979-9573-212328a65a31?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the happyhorse MCP tool happyhorse_generate_video for one video request. I checked the current Ace Data Cloud price and balance. Use model happyhorse-1.1-t2v if this account offers it. Set duration 3 seconds, resolution 720P, ratio 16:9, watermark false. Set prompt to A teal cube on a cream table, slow camera orbit, simple studio lighting, no text.. Submit at most once, keep the task ID, query it using happyhorse_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://happyhorse.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/happyhorse-video/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/9cd79226-f638-4979-9573-212328a65a31?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
