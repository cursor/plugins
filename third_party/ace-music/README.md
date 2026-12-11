# ACE Music

Create ACE Music songs and lyrics, upload reference audio, cover one owned track, blend two, and retrieve the original task.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **ACE Music**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → ACE Music → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin ace-music` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/024e09b4-52cf-5e98-a91a-efedf43104c4?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Ask “Which ACE Music models and operations are available?” To create a song, describe your idea or supply a title, lyrics and style. Save the task ID and check the same task for the finished tracks.

## MCP

Hosted endpoint `https://acemusic.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/ace-music/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/024e09b4-52cf-5e98-a91a-efedf43104c4?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
