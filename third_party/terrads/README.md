# Terrads

Cursor plugin that connects agents to [Terrads](https://terrads.com) through Terrads's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make image and video ads for your brand's products from chat. Terrads reads your brands, products, audiences and angles, writes the ad copy, creates the ads and hands back the finished files. You approve the copy, the video plan and the stills along the way, and you see the price before any credits are used. It also checks ad sizes, safe zones, text lengths and wording for Facebook, Instagram, TikTok and YouTube at no cost. Sign in with a Terrads account; no API key is needed.

## Install

Open Cursor Settings -> Plugins, search for **Terrads**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin terrads`.

## MCP

```json
{
  "mcpServers": {
    "terrads": {
      "type": "http",
      "url": "https://mcp.terrads.com/mcp"
    }
  }
}
```

Terrads supports OAuth sign-in, so there is no API key to configure. Each person signs in with their own Terrads account.

## What agents can do

| Tool |
| --- |
| `add_product` |
| `answer_run` |
| `approve_run_copy` |
| `approve_run_plan` |
| `approve_run_stills` |
| `cancel_run` |
| `check_ad_delivery` |
| `check_ad_policy` |
| `check_ad_size` |
| `check_ad_text` |
| `check_learning_phase` |
| `create_brand` |
| `create_run` |
| `edit_ad` |
| `get_account` |
| `get_ad` |
| `get_ad_specs` |
| `get_brand` |
| `get_run` |
| `get_run_results` |
| `get_safe_zones` |
| `get_video_options` |
| `list_angles` |
| `list_audiences` |
| `list_brands` |
| `list_models` |
| `list_products` |
| `list_run_stills` |
| `list_runs` |
| `list_sample_ads` |
| `prepare_ad` |
| `quote_ad_edit` |
| `quote_run` |
| `reroll_run_still` |
| `retry_run_plan` |
| `save_angle` |
| `save_audience` |
| `scan_website` |
| `show_brand` |
| `show_products` |
| `update_ad` |
| `update_brand` |
| `update_product` |
| `update_run_plan` |

## Docs

- Website: https://terrads.com
- MCP Server URL: `https://mcp.terrads.com/mcp`

Logo is the Terrads logo from the vendor's plugin submission.

## License

MIT
