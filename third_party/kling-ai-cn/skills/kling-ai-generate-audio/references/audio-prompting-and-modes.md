# 音频提示词、模式与分轨下载

## 选择模式

以当前账号 `who_am_i` 和工具 `inputSchema` 返回的模式、输入限制和数量为准。

| 文生音频需求 | 模式 | 音色和交付 |
| --- | --- | --- |
| 快速草稿、旁白、环境音或音乐 | `fast` | 0–3 个音色，从 `audio_1` 至 `audio_3`。返回混音文件，`audioDownload.kind="FILE"`，`canEdit=false`。 |
| 四人及以上对白、分轨交付或后续编辑 | `pro` | 0–10 个音色，从 `audio_1` 至 `audio_10`。支持四轨 ZIP，含 `mix`、`voice`、`sfx`、`music`，`audioDownload.kind="ZIP"`。编辑前核对实际作品的 `canEdit`。 |

默认生成一个结果；用户要求多个版本时，按当前账号的 `count.allowedValues` 校验。`voice_list` 返回的官方音色情绪列表是目录信息。把情绪和语气写进提示词，不要添加工具未声明的 `emotion` 参数。

## 写作与音色绑定

- 按听到的先后顺序交代对白、环境声、音效和音乐。除非用户要求改词，台词保持原文、原语言和标点。
- 未指定音色时，描述语言、口音、音域、语速和停顿。已绑定音色时，让提示词中的槽位与输入名逐一对应，连续编号，不引用空槽。例如：`<<<audio_1>>>` 用轻快的普通话说：“早上好！”窗外一直有细雨，台词结束后响起一声门铃。
- 音乐可描述乐器、节奏和与人声的音量关系。编辑时同时写清要改与保留的部分。例如：用 `<<<voice_2>>>` 重录 `<<<audio_1>>>` 中的旁白，保留钢琴伴奏和结尾的雨声。
- 按所选模型的 `maxWeightedLength` 检查脚本；如需缩短台词，先与用户确认。

## 文件与分轨下载

1. 用 `query_tasks({ generationId })` 查询原任务。定位要下载的已完成作品，读取 `audio_mp3`、`audio_wav`、`durationMs`、`canEdit`、`workRef` 和 `audioDownload.formats` 等实际返回字段。`workRef` 可能轮换，使用最近一次查询返回的引用。
2. 用户需要的 `MP3` 或 `WAV` 在可用格式中时，调用 `query_tasks({ generationId, download: {workRef, format} })`，返回 `download.url` 与 `download.fileName`。根据返回的 `kind` 区分单文件与四轨 ZIP。
3. 同一作品需要两种格式时，串行准备：等上一格式完成后再请求下一格式。有更新的 `workRef` 时用最新值。同一作品并发准备下载会触发服务端限流。
