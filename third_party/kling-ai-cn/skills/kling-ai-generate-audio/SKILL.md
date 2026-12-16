---
name: kling-ai-generate-audio
description: 用可灵 Audio 1.0 为对白、旁白、音效、环境音或音乐编写提示词，准备快速或专业模式的生成设置，绑定音色，并按授权生成音频、编辑专业作品或下载 MP3、WAV 和分轨文件。
license: MIT
---

# 可灵音频生成与编辑

创作或只写提示词时，先按[创作流程路由](../kling-ai/references/workflow-routing.md)选择流程，续做时沿用已有选择。远端流程接管创作指导，直接执行保留用户给定的提示词和设置。仅在本地流程下使用[音频提示词与模式](references/audio-prompting-and-modes.md)的创作建议。所有生成请求均遵守[核心 Skill](../kling-ai/SKILL.md)的身份验证、授权与单次提交规则。

- 用户只要文案时，直接交付台词或声音设计。无需查询账号、上传或提交。
- 用户只想查看已有作品或下载时，用原任务的 `generationId` 查询。下载无需生成新任务。
- 单独管理音色时，按[素材操作](../kling-ai/references/asset-workflows.md)处理。新建个人音色但缺少样本时，请用户提供音频或视频。编辑请求缺少原作品时，请用户提供任务或指定作品。
- 充值后续做时，按[恢复已暂停的生成](../kling-ai/references/tool-workflows.md#resuming-after-a-credit-pause)执行，保留原模型、模式、数量、提示词、作品和音色绑定。

## 准备与提交

1. 区分文生音频 `text_to_audio` 和编辑已有专业作品 `audio_edit`。沿用当前目标的 UUIDv7 `taskTraceId`，在支持时传入后续调用。
2. 按[能力发现](../kling-ai/references/capability-discovery.md)读取当前连接的工具声明，再用 `who_am_i` 确认账号返回兼容模型（如 `kling-audio-v1_0`）。核对所选工具的完整 `inputSchema`、模式、输入槽位、数量及 `maxWeightedLength`。工具延迟加载时使用宿主的工具发现功能。
3. 需要指定音色时，通过 `voice_list` 查询个人音色 `userVoices` 或官方音色 `ttsVoices`。取 `voice_list` 或 `voice_create` 返回的 `id`，在 `VOICE_ID` 槽位中作为 `voiceId` 传入。需创建个人音色时，先按当前工具声明上传本地音频或视频，再调用 `voice_create`。原始媒体 URL 不能代替音色 ID。
4. 文生音频的快速模式 `fast` 支持 0–3 个音色，返回混音文件。专业模式 `pro` 支持 0–10 个音色，可交付四轨 ZIP 并继续编辑。音色输入从 `audio_1` 连续编号，提示词中使用对应的 `<<<audio_N>>>`。
5. 编辑前用 `query_tasks` 查询原任务，核对目标作品已完成且 `canEdit=true`。把最新 `workRef` 作为 `arguments[]` 内的 `source_work`。源作品占 `audio_1`，可用 `<<<audio_1>>>` 指代。新增音色从 `voice_2` 至 `voice_11` 连续绑定为 `{name: "voice_N", inputType: "VOICE_ID", voiceId}`，并在提示词中用 `<<<voice_N>>>` 指定。快速模式作品不可编辑。
6. 列明工具、模型、模式、数量、提示词、源作品及每个音色对应的槽位和 ID。沿用用户对同一组未提交设置的明确授权。需要新授权时，等待用户确认。按[生成流程](../kling-ai/references/tool-workflows.md#generation)，在提交前立即用 `query_membership_and_credits` 检查余额，提交一次。
7. 支持交互的 MCP App 负责状态刷新和下载。无可用界面时，用原任务号按核心流程查状态，交付实际返回的混音链接、时长及可下载格式。用户指定格式时按[文件与分轨下载](references/audio-prompting-and-modes.md#文件与分轨下载)执行。
