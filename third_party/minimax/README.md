# MiniMax

Generate MiniMax H3 videos and retrieve the finished clip.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **MiniMax**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → MiniMax → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin minimax` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/2add8a2a-3577-4a0f-8fd4-e08aaabe8290?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the minimax MCP tool minimax_generate_video for one video request. I checked the current Ace Data Cloud price and balance. Use model MiniMax-H3 if this account offers it. Set resolution 768P, duration 4 seconds, ratio 16:9. Set content to [{"type":"text","text":"A teal cube slowly rotates on a cream tabletop, studio lighting, no text."}]. Submit at most once, keep the task ID, query it using minimax_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://minimax.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/minimax-video/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/2add8a2a-3577-4a0f-8fd4-e08aaabe8290?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
