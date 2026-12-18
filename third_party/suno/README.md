# Suno

Generate Suno music and lyrics with Ace Data Cloud; query the original task ID for completed audio.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Suno**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Suno → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin suno` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/f2b646d8-3cfd-46ef-969a-1ea9eebde329?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the Suno MCP tools to make one short instrumental piano piece for a sunrise. Check the current available models and price first. Use `chirp-v6` if it is available to this account. Submit generation once, keep the returned task ID, and query that same task until it succeeds or fails. Open the completed audio URL and report the task ID and result. If it is still pending, tell me the ID so we can resume without generating again.

## MCP

Hosted endpoint `https://suno.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/suno-music/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/f2b646d8-3cfd-46ef-969a-1ea9eebde329?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
