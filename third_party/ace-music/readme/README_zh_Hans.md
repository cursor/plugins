# ACE Music

创作歌曲和歌词，管理参考音轨并取回完成的作品。

[English](../README.md)

## 安装与配置

1. 在 Grok Build 打开 **Customize → Browse Marketplace**，搜索 **ACE Music**，选择发布者为 **Ace Data Cloud Dev** 的插件，点击 **Install**。
2. 打开 [Ace 应用控制台](https://platform.acedata.cloud/console/applications?utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)，在通用应用或已开通该服务的应用中复制 API Key。需要新密钥时，选择 **Manage Keys → Create**。
3. 在 **Customize → Plugins → ACE Music → Configure** 中将 Key 填入 **Ace Data Cloud API token** 并保存。只填 Key 原值。

也可以在对话中运行 `/add-plugin ace-music`。生成、搜索等 API 操作按应用的[服务价格](https://platform.acedata.cloud/services/024e09b4-52cf-5e98-a91a-efedf43104c4?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)计费。

## 使用示例

先问“ACE Music 支持哪些模型和操作？”要创作歌曲，可描述想法或提供标题、歌词和风格。保存返回的任务 ID，使用同一个 ID 查询完成的音轨。

## MCP

托管服务地址 `https://acemusic.mcp.acedata.cloud/mcp`. 插件使用配置中保存的应用 Key 连接。

[服务指南](https://github.com/AceDataCloud/Skills/blob/main/skills/ace-music/SKILL.md) · [服务价格](https://platform.acedata.cloud/services/024e09b4-52cf-5e98-a91a-efedf43104c4?tab=pricing&utm_source=grok_build&utm_medium=referral&utm_campaign=evergreen)
