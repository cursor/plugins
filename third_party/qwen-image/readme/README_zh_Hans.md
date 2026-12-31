# Qwen Image

根据文字或参考图生成、编辑图片。

[English](../README.md)

## 安装与配置

1. 在 Grok Build 打开 **Customize → Browse Marketplace**，搜索 **Qwen Image**，选择发布者为 **Ace Data Cloud Dev** 的插件，点击 **Install**。
2. 打开 [Ace 应用控制台](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)，在通用应用或已开通该服务的应用中复制 API Key。需要新密钥时，选择 **Manage Keys → Create**。
3. 在 **Customize → Plugins → Qwen Image → Configure** 中将 Key 填入 **Ace Data Cloud API token** 并保存。只填 Key 原值。

也可以在对话中运行 `/add-plugin qwen-image`。生成、搜索等 API 操作按应用的[服务价格](https://platform.acedata.cloud/services/9a33d10b-9f5d-438f-9701-c34906a2d891?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)计费。

## 使用示例

在 Grok Build Agent 中复制[首跑提示词](../examples/first-image.md)。它先查询 `qwen_image_list_models`，再调用一次 `qwen_image_generate`；账户可用时选 `qwen-image-3.0`、尺寸 `1024*1024`、数量 `1`、无水印。实际参数以在线工具 schema 为准。

付费生成可能先返回 task ID，此时图片仍在处理。保存这个 ID，沿同一 ID 调用 `qwen_image_get_task`，直到 `finished_at` 非空。`finished_at` 为 null 时，即使 `response.success` 为 false 也要继续查同一任务；结束后 `response.success: true` 的结果包含 `response.data[].image_url`，false 才是终态失败。聊天中断时新开聊天说“查询 Qwen Image 任务 <task_id>，不要重新生成”。打开最终 HTTPS 图片检查。

到 **Ace Data Cloud → Usage/Billing** 核对这一次生成对应的 Credits 扣费。任务查询不会再提交生成。插件免费，API 调用按当前服务价格计费。

## MCP

托管服务地址 `https://qwen-image.mcp.acedata.cloud/mcp`. 插件使用配置中保存的应用 Key 连接。

[服务指南](https://github.com/AceDataCloud/Skills/blob/main/skills/qwen-image/SKILL.md) · [服务价格](https://platform.acedata.cloud/services/9a33d10b-9f5d-438f-9701-c34906a2d891?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
