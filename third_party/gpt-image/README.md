# GPT Image

Generate or edit GPT Image pictures with Ace Data Cloud; retrieve completed images using the original task ID.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **GPT Image**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → GPT Image → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin gpt-image` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/06f2acb7-e4d4-43de-9909-76e27b4e2355?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the openai MCP tool openai_generate_image for one image request. I checked the current Ace Data Cloud price and balance. Use model gpt-image-2 if this account offers it. Set size 1024x1024, quality low, n 1, async true. Set prompt to A single blue paper sphere on a cream background, studio photograph, no text.. Submit at most once, keep the task ID, query it using openai_get_task until terminal, and open the completed result. If pending, report the ID so I can resume without a second generation.

## MCP

Hosted endpoint `https://openai.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/gpt-image-2/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/06f2acb7-e4d4-43de-9909-76e27b4e2355?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
