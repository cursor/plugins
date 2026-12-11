# Face Transform

分析或转换人脸图像。

[English](../README.md)

## 安装与配置

1. 在 Grok Build 打开 **Customize → Browse Marketplace**，搜索 **Face Transform**，选择发布者为 **Ace Data Cloud Dev** 的插件，点击 **Install**。
2. 打开 [Ace 应用控制台](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)，在通用应用或已开通该服务的应用中复制 API Key。需要新密钥时，选择 **Manage Keys → Create**。
3. 在 **Customize → Plugins → Face Transform → Configure** 中将 Key 填入 **Ace Data Cloud API token** 并保存。只填 Key 原值。

也可以在对话中运行 `/add-plugin face-transform`。生成、搜索等 API 操作按应用的[服务价格](https://platform.acedata.cloud/services/8efa1d83-9b75-4562-b44a-af95ce563d05?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)计费。

## 使用示例

在 Grok Build Agent 中复制[首跑提示词](../examples/first-run.md)。它使用 `face_detect_keypoints`，参数为 mode 1，image_url 为 `https://platform2.cdn.acedata.cloud/seedream/00355681-7e81-49a4-a8fc-d2165fe1e9fd.jpg`。执行前核对当前模型权限和价格；字段变化时以在线工具 schema 为准。

调用一次 `face_detect_keypoints` 并检查返回的face analysis。这是同步操作，没有需要轮询的 task ID。

检查所给图片的关键点数据。在 **Ace Data Cloud → Usage/Billing** 核对本次调用对应的 Credits 扣费；插件免费，API 按当前服务价格计费。

## MCP

托管服务地址 `https://face.mcp.acedata.cloud/mcp`. 插件使用配置中保存的应用 Key 连接。

[服务指南](https://github.com/AceDataCloud/Skills/blob/main/skills/face-transform/SKILL.md) · [服务价格](https://platform.acedata.cloud/services/8efa1d83-9b75-4562-b44a-af95ce563d05?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
