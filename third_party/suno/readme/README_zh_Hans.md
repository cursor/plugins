# Suno

创作歌曲和歌词，查询原任务并获取完成的音频。

[English](../README.md)

## 安装与配置

1. 在 Grok Build 打开 **Customize → Browse Marketplace**，搜索 **Suno**，选择发布者为 **Ace Data Cloud Dev** 的插件，点击 **Install**。
2. 打开 [Ace 应用控制台](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)，在通用应用或已开通该服务的应用中复制 API Key。需要新密钥时，选择 **Manage Keys → Create**。
3. 在 **Customize → Plugins → Suno → Configure** 中将 Key 填入 **Ace Data Cloud API token** 并保存。只填 Key 原值。

也可以在对话中运行 `/add-plugin suno`。生成、搜索等 API 操作按应用的[服务价格](https://platform.acedata.cloud/services/f2b646d8-3cfd-46ef-969a-1ea9eebde329?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)计费。

## 使用示例

在 Agent 聊天中复制[首跑提示词](../examples/first-song.md)。它会先检查可用模型和价格，再调用一次 `suno_generate_music`，随后用返回的 `task_id` 调用 `suno_get_task`。只有在线模型列表包含 `chirp-v6` 且账户有权限时才选它。

生成接口可能先返回已受理的任务 ID；此时音乐仍在处理中。若聊天中断或任务仍是 pending，新开聊天说：“用 `suno_get_task` 查询任务 `<task_id>`，不要重新生成。”成功后打开返回的音频地址，确认文件能播放。到 **Ace Data Cloud → Usage/Billing** 核对这一次生成对应的 Credits 扣费；插件免费，API 调用按当前服务价格计费。

## MCP

托管服务地址 `https://suno.mcp.acedata.cloud/mcp`. 插件使用配置中保存的应用 Key 连接。

[服务指南](https://github.com/AceDataCloud/Skills/blob/main/skills/suno-music/SKILL.md) · [服务价格](https://platform.acedata.cloud/services/f2b646d8-3cfd-46ef-969a-1ea9eebde329?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
