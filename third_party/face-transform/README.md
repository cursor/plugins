# Face Transform

Analyze and transform faces through Ace Data Cloud.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Face Transform**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Face Transform → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin face-transform` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/8efa1d83-9b75-4562-b44a-af95ce563d05?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the face MCP tool face_detect_keypoints for one face analysis request. I checked the current Ace Data Cloud price and balance. Set mode 1. Set image_url to https://platform2.cdn.acedata.cloud/seedream/00355681-7e81-49a4-a8fc-d2165fe1e9fd.jpg. Run once, inspect the returned result or error, and do not repeat the call automatically.

## MCP

Hosted endpoint `https://face.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/face-transform/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/8efa1d83-9b75-4562-b44a-af95ce563d05?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
