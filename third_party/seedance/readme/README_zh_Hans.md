# Seedance

生成视频并查询完成的片段。

[English](../README.md)

## 安装与配置

1. 在 Grok Build 打开 **Customize → Browse Marketplace**，搜索 **Seedance**，选择发布者为 **Ace Data Cloud Dev** 的插件，点击 **Install**。
2. 打开 [Ace 应用控制台](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)，在通用应用或已开通该服务的应用中复制 API Key。需要新密钥时，选择 **Manage Keys → Create**。
3. 在 **Customize → Plugins → Seedance → Configure** 中将 Key 填入 **Ace Data Cloud API token** 并保存。只填 Key 原值。

也可以在对话中运行 `/add-plugin seedance`。生成、搜索等 API 操作按应用的[服务价格](https://platform.acedata.cloud/services/762c5fd0-a81e-4c59-b9fe-16bcffad7d4a?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)计费。

## 使用示例

在 Grok Build Agent 中复制[首跑提示词](../examples/first-run.md)。它使用 `seedance_generate_video`，模型 `doubao-seedance-2-0-mini-260615`，参数为 duration 4 seconds, resolution 480p, ratio 16:9, generate_audio false，prompt 为 `A teal paper cube slowly rotates on a cream studio background. Static camera, no text.`。执行前核对当前模型权限和价格；字段变化时以在线工具 schema 为准。

只用 `seedance_generate_video` 提交一次，保存返回的 `task_id`，随后用同一 ID 调用 `seedance_get_task` 直到终态。pending 不代表已完成；成功后打开结果地址。不要为轮询重新生成。

打开返回的video结果并检查。在 **Ace Data Cloud → Usage/Billing** 核对本次调用对应的 Credits 扣费；插件免费，API 按当前服务价格计费。

## MCP

托管服务地址 `https://seedance.mcp.acedata.cloud/mcp`. 插件使用配置中保存的应用 Key 连接。

[服务指南](https://github.com/AceDataCloud/Skills/blob/main/skills/seedance-video/SKILL.md) · [服务价格](https://platform.acedata.cloud/services/762c5fd0-a81e-4c59-b9fe-16bcffad7d4a?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
