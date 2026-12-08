# Fish Audio for Grok Build

Generate Fish Audio speech and retrieve the finished audio. This independent plugin is maintained by Ace Data Cloud, uses the [Ace Data Cloud fish MCP](https://github.com/AceDataCloud/MCPs/tree/main/fish), and includes a focused Agent skill. Available tools and limits come from the live MCP schema.

[简体中文教程](readme/README_zh_Hans.md) · [Copyable first-run prompt](examples/first-run.md) · [Current pricing](https://platform.acedata.cloud/models?utm_source=opensource&utm_medium=referral&utm_campaign=evergreen&utm_content=fish_audio_cursor_shared_readme_pricing_en)

## 1. Search and install

Download the [plugin ZIP](https://github.com/AceDataCloud/Skills/releases/download/grok-build-fish-audio-acedatacloud-v2.0.1/fish-audio-acedatacloud-2.0.1.zip), extract it and move the entire `fish-audio-acedatacloud` folder into `~/.cursor/plugins/local/`. Enable local plugin imports, reload the window and configure the key under **Customize → Plugins**.

In Cursor 3.24, open **Customize → Browse Marketplace**, search for **Fish Audio by Ace Data Cloud**, confirm **Ace Data Cloud Dev** and the service logo, then click **Add**. Older releases may put Plugins under Settings. You can also use `/add-plugin fish-audio-acedatacloud` in chat. If the listing is not live, review this source under `~/.cursor/plugins/local/fish-audio-acedatacloud/`; local installation does not prove Marketplace publication.

The plugin identifier changed from `fish-audio` in version 2.0.0 because Grok Build uses that name for a separate integration. Disable the old local copy before enabling the renamed copy to avoid duplicate tools, and configure the existing service key in the new plugin if needed.

## 2. Get a service API key

1. Sign in at [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=opensource&utm_medium=referral&utm_campaign=evergreen&utm_content=fish_audio_cursor_shared_readme_api_key_en).
2. Open **General application** or a service-specific application. Copy an existing API key, or use **Manage Keys → Create** for a separate Grok Build key.
3. Confirm Fish Audio access, [current price](https://platform.acedata.cloud/models?utm_source=opensource&utm_medium=referral&utm_campaign=evergreen&utm_content=fish_audio_cursor_shared_readme_pricing_en), and balance. If **Allowed APIs** restrictions are enabled, include /fish/tts, /fish/tasks.

Use a service API key, not a platform management token. Do not put it in chat or source files.

## 3. Configure the plugin

Open **Customize → Plugins → Fish Audio by Ace Data Cloud → Configure**, paste the key string into **Ace Data Cloud API token**, and click **Save**. Grok Build uses it as `ACEDATACLOUD_API_TOKEN`; the plugin adds `Bearer `. Reconnect the MCP server if tools are missing. The hosted endpoint needs no local Python installation.

```json
{
  "mcpServers": {
    "fish": {
      "type": "http",
      "url": "https://fish.mcp.acedata.cloud/mcp",
      "headers": {
        "Authorization": "Bearer ${ACEDATACLOUD_API_TOKEN}"
      }
    }
  }
}
```

## 4. Run the first example

Open Grok Build Agent and paste the [first-run prompt](examples/first-run.md). It asks for `fish_generate_audio`, model `s2-pro` and format mp3, async true. The sample text is `Hello. This is a short Ace Data Cloud Grok Build test.`. Verify live model access and price before running.

Submit with `fish_generate_audio` once. Save the returned `task_id` and use `fish_get_task` with that same ID until terminal. Pending is not a completed audio; open the returned result URL on success. Never regenerate merely to poll.

Open the returned audio and inspect it. In **Ace Data Cloud → Usage/Billing**, match this call to its deducted Credits record. The plugin is free; API calls follow current service pricing.

## Troubleshooting

| Symptom | Action |
| --- | --- |
| Plugin or tools are missing | Check the Fish Audio listing, configure the key, and reconnect MCP. |
| 401 or 403 | Check key validity, service access, balance, and Allowed APIs; do not include `Bearer ` in the configured value. |
| Invalid model or argument | Use the live tool schema and a model this account can access. |
| Pending task | Query the original task ID; do not regenerate to poll. |
| 429, timeout, or 5xx | Inspect the original task and usage history before another paid submission. |
| Result URL will not open | Confirm a terminal success and use the URL returned by that call. |

[Source](https://github.com/AceDataCloud/Skills/tree/main/platforms/grok-build/fish-audio-acedatacloud) · [Report a problem](https://github.com/AceDataCloud/Skills/issues) · dev@acedata.cloud. The logo reuses an existing Ace Data Cloud integration asset. This tool plugin does not register a Grok Build chat-model provider.
