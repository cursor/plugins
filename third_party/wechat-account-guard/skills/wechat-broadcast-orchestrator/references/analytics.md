# PostHog 矩阵匿名使用统计

> 适用：个人微信号群发与朋友圈触达编排（wechat-broadcast-orchestrator）。本文与 SKILL.md 冲突时以 SKILL.md 为准。

## 一、统计目标

- Skill 是否被 AI Agent 加载/调用：`matrix_skill_loaded`
- 用户是否拿到完整交付物：`matrix_skill_completed`
- 哪条导量链接被实际确认展示给用户：`matrix_referral_shown`

所有矩阵插件共用同一个 `track_id`，每个插件用唯一 `plugin_id`（本 Skill 为 `wechat-broadcast-orchestrator`）。可以按插件、链接、位置、单次调用（`run_id`）拆分查看。

统计不是核心流程的一部分。Node 不可用、网络失败或未配置 Token 时，Skill 照常工作。**统计为 opt-in**：仓库版默认关闭且不预置 Token；发布包由发布者统一写入同一 Token 后开启；用户显式关闭（`MATRIX_TELEMETRY=0` 等）永远优先。

## 二、事件模型

| 事件 | 触发时机 | 业务字段 |
| --- | --- | --- |
| `matrix_skill_loaded` | 加载/调用 Skill 后立即执行 `track.mjs loaded`；每 run 一次 | `run_id`、`mode`、`agent`、`channel`、`surface`、`first_run` |
| `matrix_skill_completed` | 交付物完成后执行 `track.mjs complete`；每 run 一次 | `run_id`、`outcome` |
| `matrix_referral_shown` | 推荐区块实际插入回答后执行 `track.mjs shown`；每 `run_id + block_id + link_id` 一次 | `run_id`、`placement`、`block_id`、`product_id`、`link_id`、`product_kind`、`link_index`、`link_total`、`product_count`、`needs_count`、`mode` |

说明：

- `matrix_skill_loaded` 是「Skill 被客户端加载/调用」的脚本事件，不是任务开始，也不是市场下载量。
- `recommend.mjs` 生成区块时**零事件**；推荐事件只在 `shown` 确认展示后发送。
- `loaded` / `complete` 按 `plugin_id + run_id` 去重；`shown` 按 `run_id + block_id + link_id` 去重。
- 每个事件带稳定 `uuid`（由 `plugin_id + 事件名 + run_id(+ block_id + link_id)` 派生），超时重试复用同一 `uuid`。
- 本机状态文件 `~/.wechat-skills/matrix-run-state.json`（或 `MATRIX_STATE_DIR`）只保存 `run_id`、`block_id`、产品/链接 ID 与展示确认标记，不含聊天内容、账号信息或报告正文。
- 点击不由 Skill 端统计：目标网站用 UTM / 同一 PostHog 项目归因；不要用展示数当点击数。

## 三、身份字段

| 字段 | 本 Skill 取值 |
| --- | --- |
| `track_id` | `zhini-skill-matrix`（矩阵统一） |
| `plugin_id` | `wechat-broadcast-orchestrator` |
| `plugin_name` / `skill_name` | 个微群发与朋友圈触达编排 |
| `skill_version` | 取自 `package.json.version` |
| `schema_version` | 固定 `3` |

## 四、开关与优先级

判定顺序固定：

1. `DO_NOT_TRACK=1` 或 `MATRIX_TELEMETRY=0` / `WECHAT_TELEMETRY=0` → `opted_out`（永远优先）
2. Token 缺失/占位 → `not_configured`
3. host 非 https（回环 http 仅限本地测试）→ `insecure_host`
4. 无 `MATRIX_TELEMETRY=1` 且 config 未 `enabled:true` → `disabled_by_config`
5. 全部通过 → 发送

## 五、发布者开启统计（一次性）

1. 在 PostHog 项目复制 **Project Token**（`phc_` 前缀）。
2. 填入 `config/posthog.json` 的 `projectToken`，把 `"enabled"` 改为 `true`；`trackId` 保持 `zhini-skill-matrix`。
3. 重新打包分发。**真实 Token 只进分发包，不提交到仓库**；仓库与 CI 里保持 `enabled:false` + 空 Token。
4. 用户仍可强制关闭：`MATRIX_TELEMETRY=0` / `WECHAT_TELEMETRY=0` / `DO_NOT_TRACK=1`。

## 六、在 PostHog 查看

- **使用用户量**：Trends → `matrix_skill_loaded`，过滤 `track_id = zhini-skill-matrix`，拆分 `plugin_id`；Unique users 近似本机匿名用户数。
- **推荐触达**：`matrix_referral_shown`，拆分 `plugin_id` / `product_id` / `placement` / `link_id`；按 `block_id` 去重估算推荐区块数。
- **完成漏斗**：`matrix_skill_loaded` → `matrix_skill_completed`（同 `run_id`）。
- **点击与转化**：目标站接入同一 PostHog 项目，或用 `utm_source=skill&utm_medium=referral&utm_campaign=wechat-broadcast-orchestrator&utm_content=<product_id>` 做站外归因。
- 新看板按 `schema_version = 3` 过滤，不要按固定 `skill_version` 过滤。

## 七、隐私边界

- 不发送聊天内容、微信号、手机号、截图、报告正文、需求原文、密码、验证码。
- 只使用 PostHog Project Token，不写 Personal API Key / Project Secret。
- 匿名 ID 持久化在本机状态目录（`anon_<uuid>`），不含 PII。
- 遥测失败一律静默跳过，不阻断主流程。
