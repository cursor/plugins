# Wan

Generate Wan videos and retrieve the finished clip.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Wan**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Wan → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin wan` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/f35a16da-726b-425f-96ba-bec7436cfc23?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the wan MCP tool wan_generate_video for one video request. I checked the current Ace Data Cloud price and balance. Use model wan3.0-video if this account offers it. Set duration 5 seconds, resolution 720P, ratio 16:9, audio false. Set prompt to A teal cube slowly rotates on a cream tabletop, studio lighting, no text.. Submit at most once, keep the task ID, query it using wan_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://wan.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/wan-video/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/f35a16da-726b-425f-96ba-bec7436cfc23?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
