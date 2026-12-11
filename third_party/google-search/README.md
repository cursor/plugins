# Google Search

Search Google web results in Cursor Agent.

[简体中文](readme/README_zh_Hans.md)

## Install and configure

1. In Grok Build, open **Customize → Browse Marketplace**, search for **Google Search**, select the plugin published by **Ace Data Cloud Dev**, and click **Install**.
2. Open [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen). Copy an API key from your General Application or an application with access to this service. To create a separate key, select **Manage Keys → Create**.
3. In **Customize → Plugins → Google Search → Configure**, paste the raw key in **Ace Data Cloud API token** and save.

You can also run `/add-plugin google-search` in chat. API operations use your application’s credits at the [service rate](https://platform.acedata.cloud/services/a9af5926-e8d8-4c5e-bdef-bbebf19cdbc3?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen).

## Example

> Use the serp MCP tool serp_google_search for one search results request. I checked the current Ace Data Cloud price and balance. Set number 3, page 1, search_type search. Set query to site:cursor.com plugin marketplace. Run once, inspect the returned result or error, and do not repeat the call automatically.

## MCP

Hosted endpoint `https://serp.mcp.acedata.cloud/mcp`. The plugin uses the application key saved in Configure.

[Service guide](https://github.com/AceDataCloud/Skills/blob/main/skills/google-search/SKILL.md) · [Pricing](https://platform.acedata.cloud/services/a9af5926-e8d8-4c5e-bdef-bbebf19cdbc3?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
