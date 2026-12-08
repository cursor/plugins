# Grok Video

通过文字或参考图生成视频。

[English](../README.md)

## 安装与配置

1. 在 Grok Build 打开 **Customize → Browse Marketplace**，搜索 **Grok Video**，选择发布者为 **Ace Data Cloud Dev** 的插件，点击 **Install**。
2. 打开 [Ace 应用控制台](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)，在通用应用或已开通该服务的应用中复制 API Key。需要新密钥时，选择 **Manage Keys → Create**。
3. 在 **Customize → Plugins → Grok Video → Configure** 中将 Key 填入 **Ace Data Cloud API token** 并保存。只填 Key 原值。

也可以在对话中运行 `/add-plugin grok-video`。生成、搜索等 API 操作按应用的[服务价格](https://platform.acedata.cloud/services/cbfe0ade-0b4e-4c42-83f4-3e2d5b429545?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)计费。

## 使用示例

在 Grok Build Agent 中复制[首跑提示词](../examples/first-run.md)。它使用 `grok_text_to_video`，模型 `grok-imagine-video-1.5-fast:reverse`，参数为 duration 6 seconds, resolution 480p，prompt 为 `A teal cube slowly rotates on a cream tabletop, studio lighting, no text.`。执行前核对当前模型权限和价格；字段变化时以在线工具 schema 为准。

只用 `grok_text_to_video` 提交一次，保存返回的 `task_id`，随后用同一 ID 调用 `grok_get_task` 直到终态。pending 不代表已完成；成功后打开结果地址。不要为轮询重新生成。

打开返回的video结果并检查。在 **Ace Data Cloud → Usage/Billing** 核对本次调用对应的 Credits 扣费；插件免费，API 按当前服务价格计费。

## MCP

托管服务地址 `https://grok.mcp.acedata.cloud/mcp`. 插件使用配置中保存的应用 Key 连接。

[服务指南](https://github.com/AceDataCloud/Skills/blob/main/skills/grok-video/SKILL.md) · [服务价格](https://platform.acedata.cloud/services/cbfe0ade-0b4e-4c42-83f4-3e2d5b429545?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
