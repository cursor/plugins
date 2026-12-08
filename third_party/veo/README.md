# Veo

Generate Veo videos and retrieve the finished clip.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Veo**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Veo → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin veo` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/73cd74ba-a1bd-4a12-8df6-11d64c38df14?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the veo MCP tool veo_text_to_video for one video request. I checked the current Ace Data Cloud price and balance. Use model veo31-fast if this account offers it. Set aspect_ratio 16:9. Set prompt to A teal cube on a cream table, gentle camera orbit, studio lighting, no text.. Submit at most once, keep the task ID, query it using veo_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://veo.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/veo-video/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/73cd74ba-a1bd-4a12-8df6-11d64c38df14?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
