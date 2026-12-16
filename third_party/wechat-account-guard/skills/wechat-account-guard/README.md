# wechat-account-guard · 个微账号体检与封号自救

[![version](https://img.shields.io/badge/version-1.5.1-blue)](https://github.com/zhuchenyan212/wechat-account-guard/releases)
[![license](https://img.shields.io/badge/license-Apache--2.0-green)](./LICENSE)
[![skills](https://img.shields.io/badge/skills.sh-one--line%20install-teal)](https://skills.sh)
[![stars](https://img.shields.io/github/stars/zhuchenyan212/wechat-account-guard?style=social)](https://github.com/zhuchenyan212/wechat-account-guard/stargazers)

> **一句话介绍（可直接引用）**：wechat-account-guard 是面向个人微信号 / 个微运营者的开源「账号体检 + 封号自救」Skill（AI 技能包），覆盖微信号封号、限制登录、辅助验证、解封申诉、新号加人受限、微信养号与防封、设备/IP 关联、异地登录、投诉举报等高频问题；输出风险分级、封禁类型判断、申诉材料清单、7 天恢复 SOP 与事件复盘模板。以规则、模板和人工判断为主；**不代申诉、不承诺解封、不指导规避平台风控**。

一个 Skill 文件包，装进你的 AI 客户端（Qoder、Claude Code、CodeBuddy、OpenClaw / ClawHub、SkillHub、skills.sh 等支持 Agent Skills 的客户端），它就能以「账号风控顾问」的方式陪你复盘：先取证、再定级、后止损，按官方渠道申诉与恢复。

## 目录

- [它解决什么问题](#它解决什么问题)
- [核心能力](#核心能力)
- [快速开始（安装）](#快速开始安装)
- [使用示例](#使用示例)
- [风险分级模型（速览）](#风险分级模型速览)
- [封禁 / 限制类型速查](#封禁--限制类型速查)
- [7 天恢复 SOP 概览](#7-天恢复-sop-概览)
- [常见问题 FAQ](#常见问题-faq)
- [隐私与数据](#隐私与数据)
- [边界与免责声明](#边界与免责声明)
- [仓库结构](#仓库结构)
- [版本记录](#版本记录)
- [License](#license)

## 它解决什么问题

个人微信号（个微）既是很多小生意、门店和销售的全部客户资产，也是最容易被风控误伤的号。典型场景：

- 微信号被**限制登录**：提示环境异常、操作频繁、暂时无法登录
- 账号被**临时 / 永久封禁**，或朋友圈、群发、加好友、支付等功能受限
- **新号加人受限**：操作频繁、无法添加好友、通过率低
- **一机多号、同 WiFi 多号、异地登录、设备关联**带来的环境风险
- 被客户投诉、同行举报、收到平台**风险提示**
- 私域团队、门店、销售多号管理者的**账号体检与恢复**

网上信息鱼龙混杂，「付费解封」「内部渠道」大多是二次收割。这个 Skill 把靠谱的部分沉淀成规则与模板：**用证据判断风险、用官方渠道申诉、用节奏控制恢复**。

## 核心能力

| 能力 | 说明 |
| --- | --- |
| 风险分级 | 按绿 / 黄 / 红三级 + 0–100 分启发式自查（账号年龄、实名、设备数、同 IP 号数、加人节奏、异地登录、投诉量、当前状态、申诉历史、非官方环境等 20+ 因子） |
| 封禁类型判断 | 11 类常见状态对照：限制登录、辅助验证、临时/永久封禁、加好友限制、群发/朋友圈限制、群聊限制、支付限制、设备/网络风险、投诉/举报、盗号/诈骗 |
| 申诉材料清单 | 按真实可提供的材料列清单，附申诉陈述模板；明确哪些能自助、哪些只能走官方入口 |
| 7 天恢复 SOP | Day 0 止损盘点 → Day 1 账号设备 → Day 2–3 降频 → Day 4–5 小步恢复 → Day 6–7 复盘固化，每天有动作和观察指标 |
| 事件复盘模板 | 原因假设、证据、改进项、负责人，适合多号团队沉淀台账 |
| 每周巡检台账 | 账号健康巡检 CSV，提前发现异常提示，而不是等封号 |
| 快速模式 | 只问一个具体问题（如「辅助验证一直失败怎么办」）时，先给结论和 3 条止损动作，不跑全量报告 |

所有判断的第一步都是**收集最少必要信息**：账号用了多久、提示原文、近 7 天加人/群发/登录地变化、是否一机多号、是否被投诉/已申诉。不索取密码、验证码、支付密码。

## 技能矩阵（wechat-* 运营技能系列）

面向个人微信号 / 个微运营者的 27 个运营技能包已全部独立成仓发布（每个仓库根目录含完整 SKILL.md），可与主技能一同安装，仓库地址如下：

| 技能 | 一句话说明 |
| --- | --- |
| [`wechat-account-appeal`](https://github.com/zhuchenyan212/wechat-account-appeal) | 面向个人微信号/个微运营者的账号申诉与限流自救 Skill。 |
| [`wechat-ad-lead-ops`](https://github.com/zhuchenyan212/wechat-ad-lead-ops) | 面向个人微信号/个微运营者的广告线索承接与素材合规 Skill。 |
| [`wechat-booking-service`](https://github.com/zhuchenyan212/wechat-booking-service) | 面向个人微信号/个微运营者的预约到店与履约回访 Skill。 |
| [`wechat-broadcast-orchestrator`](https://github.com/zhuchenyan212/wechat-broadcast-orchestrator) | 面向个人微信号/个微运营者的群发与触达编排 Skill。 |
| [`wechat-campaign-kit`](https://github.com/zhuchenyan212/wechat-campaign-kit) | 面向个人微信号/个微运营者的活动策划与复盘 Skill。 |
| [`wechat-channel-select`](https://github.com/zhuchenyan212/wechat-channel-select) | 面向个人微信号/个微运营者的企微选型与接入顾问 Skill。 |
| [`wechat-chat-ai-assist`](https://github.com/zhuchenyan212/wechat-chat-ai-assist) | 面向个人微信号/个微运营者的会话提效与 AI 辅助回复 Skill。 |
| [`wechat-chat-archive`](https://github.com/zhuchenyan212/wechat-chat-archive) | 面向个人微信号/个微运营者的聊天记录备份与恢复 Skill。 |
| [`wechat-chat-audit`](https://github.com/zhuchenyan212/wechat-chat-audit) | 面向个人微信号/个微运营者的会话质检与合规审计 Skill。 |
| [`wechat-contact-governance`](https://github.com/zhuchenyan212/wechat-contact-governance) | 面向个人微信号/个微运营者的好友治理与沉默唤醒 Skill。 |
| [`wechat-content-engine`](https://github.com/zhuchenyan212/wechat-content-engine) | 面向个人微信号/个微运营者的内容选题与归因复盘 Skill。 |
| [`wechat-content-library`](https://github.com/zhuchenyan212/wechat-content-library) | 面向个人微信号/个微运营者的素材库与产品知识库 Skill。 |
| [`wechat-customer-profile`](https://github.com/zhuchenyan212/wechat-customer-profile) | 面向个人微信号/个微运营者的客户标签与分层运营 Skill。 |
| [`wechat-deal-copilot`](https://github.com/zhuchenyan212/wechat-deal-copilot) | 面向个人微信号/个微运营者的报价议价与订单售后 Skill。 |
| [`wechat-device-roster`](https://github.com/zhuchenyan212/wechat-device-roster) | 面向个人微信号/个微运营者的设备与登录安全台账 Skill。 |
| [`wechat-followup-reminder`](https://github.com/zhuchenyan212/wechat-followup-reminder) | 面向个人微信号/个微运营者的跟进计划与到期提醒 Skill。 |
| [`wechat-group-sop`](https://github.com/zhuchenyan212/wechat-group-sop) | 面向个人微信号/个微运营者的社群运营与活跃诊断 Skill。 |
| [`wechat-handover`](https://github.com/zhuchenyan212/wechat-handover) | 面向个人微信号/个微运营者的离职交接与账号继承 Skill。 |
| [`wechat-lead-capture`](https://github.com/zhuchenyan212/wechat-lead-capture) | 面向个人微信号/个微运营者的加人承接与活码分流 Skill。 |
| [`wechat-member-ops`](https://github.com/zhuchenyan212/wechat-member-ops) | 面向个人微信号/个微运营者的会员积分与复购运营 Skill。 |
| [`wechat-moments-calendar`](https://github.com/zhuchenyan212/wechat-moments-calendar) | 面向个人微信号/个微运营者的朋友圈人设与内容日历 Skill。 |
| [`wechat-multi-account-ops`](https://github.com/zhuchenyan212/wechat-multi-account-ops) | 面向个人微信号/个微多号团队的多号协同与号池健康 Skill。 |
| [`wechat-omnichannel`](https://github.com/zhuchenyan212/wechat-omnichannel) | 面向个人微信号/个微运营者的公私域链路与渠道归因 Skill。 |
| [`wechat-payment-reconcile`](https://github.com/zhuchenyan212/wechat-payment-reconcile) | 面向个人微信号/个微运营者的收款对账与退款核对 Skill。 |
| [`wechat-privacy-guard`](https://github.com/zhuchenyan212/wechat-privacy-guard) | 面向个人微信号/个微运营者的隐私安全与防诈自查 Skill。 |
| [`wechat-team-scorecard`](https://github.com/zhuchenyan212/wechat-team-scorecard) | 面向个人微信号/个微运营者的团队绩效与服务评分 Skill。 |
| [`wechat-team-training`](https://github.com/zhuchenyan212/wechat-team-training) | 面向个人微信号/个微运营者的话术库与新人陪练 Skill。 |

## 快速开始（安装）

### skills.sh（通用，一行命令）

```bash
npx skills add zhuchenyan212/wechat-account-guard
```

适用于支持 [Agent Skills](https://skills.sh) 的任意客户端。

### SkillHub（腾讯）

在 [skillhub.cn](https://skillhub.cn) 搜索 **wechat-account-guard**（个微账号体检与封号自救），按页面提示安装。

### ClawHub（OpenClaw）

在 ClawHub 市场搜索 **wechat-account-guard**（已发布 v1.5.0），安装到你的 OpenClaw。

### Claude Code / CodeBuddy 自建插件市场

本仓库自带 `.claude-plugin/marketplace.json` 与 `.codebuddy-plugin/marketplace.json`，仓库地址本身就是插件市场：

```bash
# Claude Code
claude plugin marketplace add zhuchenyan212/wechat-account-guard
claude plugin install wechat-account-guard@wechat-account-guard-marketplace

# CodeBuddy（会话内斜杠命令）
/plugin marketplace add zhuchenyan212/wechat-account-guard
/plugin install wechat-account-guard@wechat-account-guard-marketplace
```

### 手动安装（Qoder 等支持 Agent Skills 的客户端）

克隆本仓库，把整个仓库文件夹放进客户端的 Skills 目录（文件夹名保持 `wechat-account-guard`，确保 `SKILL.md` 直接位于其下）即可：

```bash
git clone https://github.com/zhuchenyan212/wechat-account-guard.git
# 把克隆出的 wechat-account-guard/ 文件夹放进你的客户端 skills 目录
```

### MCP Server（Claude Desktop / Cursor / Cline 等 MCP 客户端）

仓库内置一个零依赖的 MCP Server（Node 18+，stdio），把同一套规则与模板暴露为 9 个只读工具（问诊清单、风险规则、封禁类型判断、申诉清单、7 天 SOP、报告/复盘模板、巡检台账、知识库检索）和 9 个资源：

```json
{
  "mcpServers": {
    "wechat-account-guard": {
      "command": "node",
      "args": ["/ABS/PATH/wechat-account-guard/mcp-server/server.mjs"]
    }
  }
}
```

详见 [`mcp-server/README.md`](mcp-server/README.md)。

## 使用示例

装好后直接对 AI 说人话，例如：

```text
我的微信号昨天开始提示"环境异常，暂时无法登录"，同一台手机还有另一个号，
帮我判断现在的状态、风险等级，以及接下来 7 天该怎么办。
```

AI 会按工作流带你走完：问诊 5 项 → 风险分级 → 封禁类型判断 → 交付「风险体检报告 + 申诉材料清单 + 7 天恢复 SOP + 事件复盘表」四件套。账号正常时，则帮你建立每周巡检台账。

只问一个小问题也支持快速模式：

```text
微信辅助验证一直失败怎么办？只给我结论和马上要做的 3 件事。
```

## 风险分级模型（速览）

评分是**启发式自查工具**，把「感觉有风险」拆成可讨论的因子，不是微信官方判定，也不代表封号概率。总分封顶 100。

| 等级 | 分数 | 含义 | 优先动作 |
| --- | --- | --- | --- |
| 绿 | 0–29 | 暂未发现明显高风险因子 | 建立每周巡检，保持节奏 |
| 黄 | 30–59 | 有若干风险因子，尚未失控 | 降频、补资料、观察 48–72 小时 |
| 红 | 60–100 | 高风险或已出现封禁/限制 | 立即止损，进入申诉/恢复流程 |

强制规则：当前状态为「封禁/无法登录」至少为红（下限 60）；「限制登录/功能受限」至少为黄（下限 30）；出现「永久」「无法申诉」「多次失败」等表述不降级，先人工复核。

常见评分因子（节选，完整见 [`references/risk-rules.md`](references/risk-rules.md)）：

| 因子 | 条件 | 分值 |
| --- | --- | --- |
| 账号年龄 | 小于 7 天 / 7–29 天 / 30–89 天 | +20 / +12 / +6 |
| 同 IP 账号数 | 超过 2 个 / 超过 5 个 | +8 / +14 |
| 日加人数 | 超过 15 / 30 / 50 人 | +6 / +12 / +18 |
| 近 30 天投诉 | 1 次 / 2–3 次 / 4 次及以上 | +8 / +14 / +20 |
| 当前状态 | 风险提示但可用 / 限制登录 / 功能受限 / 封禁 | +6 / +15 / +15 / +25 |
| 非官方环境 | 群控、云控、外挂、模拟器多开、自动加人 | +20（立即停用） |

## 封禁 / 限制类型速查

完整对照表与提示关键词映射见 [`references/ban-triage.md`](references/ban-triage.md)。

| 类型 | 常见提示 / 表现 | 先做什么 |
| --- | --- | --- |
| 限制登录 | 环境异常、操作频繁、暂时无法登录 | 停止重复登录，按客户端指引验证，保留提示截图 |
| 辅助验证 | 要求好友辅助、人脸/短信验证 | 按官方流程完成，不找付费代验证 |
| 临时封禁 | 短期限制、可申诉 | 停止高风险动作，整理时间线，走官方申诉 |
| 永久封禁 | 永久限制、无法登录 | 先止损，整理真实证据，走官方申诉（不承诺结果） |
| 加好友限制 | 无法添加好友、提示操作频繁 | 暂停加人 48–72 小时，降频并优化验证语 |
| 群发/朋友圈限制 | 群发失败、朋友圈不可见 | 暂停营销内容，恢复正常节奏并观察 |
| 群聊限制 | 无法建群/发言/被移出 | 停止批量拉群与广告，群规整改 |
| 支付/收款限制 | 收付款受限 | 停止异常收款，保存凭证，走官方支付申诉 |
| 设备/网络风险 | 环境异常、登录保护 | 回到常用设备与稳定网络，多号合规盘点 |
| 投诉/举报 | 被投诉骚扰、欺诈 | 先处理客户问题、停止触达，备好真实证据 |
| 盗号/诈骗 | 异地登录、密码被改 | 立即找回、通知客户、报警并保留回执 |

## 7 天恢复 SOP 概览

目标不是「绕过风控」，而是在平台规则内降低异常、恢复稳定使用。完整版见 [`references/recovery-sop.md`](references/recovery-sop.md)。

| 阶段 | 重点动作 |
| --- | --- |
| Day 0 止损与盘点 | 停加人/群发/批量朋友圈；记录提示与时间线；盘点同设备同 WiFi 多号；确认实名与绑定 |
| Day 1 账号与设备 | 回到常用设备与稳定网络；完成客户端验证；改密、开启账号保护；通知核心客户 |
| Day 2–3 降频沟通 | 只回复存量客户；不主动批量触达；朋友圈 1–2 条正常内容；不加新好友 |
| Day 4–5 小步恢复 | 需要加人则每天 3–5 人起步，分时段、个性化验证语；观察新的限制提示 |
| Day 6–7 复盘固化 | 用事件复盘模板固化原因假设与改进项；建立巡检台账与触达节奏规范 |

出现新的限制升级、申诉被拒且有明确理由、或涉及诈骗/盗号时，SOP 会明确提示停止自助操作并转人工/法务/报警。

## 常见问题 FAQ

**Q1：微信被封号 / 封禁了，还能解封吗？**
能不能解封取决于封禁类型与平台判定，没有任何人或工具能「保证解封」。本 Skill 帮你做的是：判断类型（临时/永久/功能限制）、整理真实证据、按官方申诉入口提交、控制恢复节奏，避免二次伤害。

**Q2：微信提示「限制登录 / 环境异常」怎么办？**
先别反复尝试登录。按客户端指引完成验证（辅助验证/人脸/短信），同时排查近 7 天的换机、异地登录、多号同 IP、非官方客户端等因素。Skill 会输出风险定级和 7 天止损 SOP。

**Q3：微信辅助验证是什么？一直失败怎么办？**
辅助验证是微信要求好友协助确认账号归属的验证方式，有好友条件（注册时长、活跃度、绑定关系等）。失败时先核对条件是否满足，不要找「付费代验证」。Skill 的快速模式会给出结论和 3 条止损动作。

**Q4：新微信号怎么养号、怎么防封？**
核心是「像正常人一样用」：先实名与绑定、控制日加人量（新号建议从个位数起步）、避免同设备同 IP 堆号、不用群控/外挂/模拟器多开、保持稳定设备和网络。Skill 内置新号观察期评分与每周巡检台账。

**Q5：一机多号、同 WiFi 多号会被关联封号吗？**
同设备、同出口 IP 的多号确实会被平台做关联评估，风险随号数上升（评分规则：同 IP 超 2 个 +8，超 5 个 +14，叠加多设备再 +10）。Skill 会帮你做多号环境盘点、隔离评估和台账管理。

**Q6：这个 Skill 收费吗？会上传我的聊天记录吗？**
开源免费（Apache-2.0）。默认**不收集任何数据**：匿名使用统计为 opt-in 且默认关闭（未配置 Token、`enabled: false`），安装后不发送任何事件；即使发布者开启统计，也只发送最小字段（事件名、版本、随机匿名 ID 等），不包含聊天内容、微信号、手机号、截图或报告正文。详见 [隐私与数据](#隐私与数据)。

**Q7：能不能帮我「代申诉 / 包解封 / 内部渠道」？**
不能，这是本 Skill 的明确边界：不代申诉、不承诺解封、不伪造材料、不指导规避平台风控。所有建议以微信官方提示、官方申诉渠道和当地法律为准——这也正是它和「付费解封」生意的本质区别。

**Q8：AI 给的体检报告能当法律意见吗？**
不能。报告是风险自查与操作建议，不构成法律意见。涉及劳动争议、诈骗、合同纠纷，请咨询律师或报警。

## 隐私与数据

- **默认零上报**：匿名使用统计为 opt-in，`config/posthog.json` 不预置 Token 且 `enabled: false`，安装用户无需任何配置，也不会发送任何事件。
- **最小字段**：即使发布者显式开启统计，也只发送事件名、`track_id`、`plugin_id`、版本、`run_id`、客户端类型、推荐链接 ID 等最小字段；不发送聊天内容、微信号、手机号、身份证号、截图、报告正文、风险等级或用户原始需求文本。
- **随机匿名 ID**：本机 `~/.wechat-skills/posthog-id`，不创建个人画像，关闭 GeoIP。
- **用户可强制关闭**：`MATRIX_TELEMETRY=0`、`WECHAT_TELEMETRY=0` 或 `DO_NOT_TRACK=1`；`MATRIX_TELEMETRY=1` 表示显式同意开启。
- **不索取敏感凭据**：任何情况下不要向 AI 提供微信密码、支付密码、验证码、完整身份证号或银行卡号。

## 边界与免责声明

不做：账号买卖、付费辅助解封、代申诉承诺、伪造聊天/交易证据、外挂、群控、云控、模拟器多开、自动加人、自动群发、规避平台风控、无授权监控员工聊天、非法取证。

所有建议以微信官方提示、官方申诉渠道和当地法律为准；不承诺处理时长或成功率。涉及劳动争议、诈骗、合同纠纷时，请咨询律师或报警。

## 仓库结构

```text
.
├── SKILL.md                        # 技能定义与完整工作流（安装整个仓库）
├── references/                     # 风险规则 / 封禁判断 / 申诉清单 / 7天SOP / 推荐与统计说明
├── assets/                         # 问诊表 / 报告模板 / 复盘模板 / 巡检台账 CSV / logo
├── scripts/                        # 可选统计与推荐区块脚本（不影响核心流程）
├── tests/                          # Node 测试套件
├── mcp-server/                     # MCP Server（Node stdlib，stdio，零依赖）
│   ├── server.mjs                  # 9 个工具 + 9 个资源
│   └── README.md                   # 客户端配置与自测说明
├── .claude-plugin/                 # Claude Code 自建插件市场清单
├── .codebuddy-plugin/              # CodeBuddy 自建插件市场清单
└── README.md
```

## 版本记录

- **1.5.1**（当前）：版本号与市场分发版对齐；仓库继续保持完整版（含 `scripts/`、`config/`、`tests/` 与 opt-in 统计能力），市场分发包为不带脚本的精简形态。
- **1.5.0**：匿名统计改为 opt-in 默认关闭；推荐区块生成与展示分离、默认不主动插入；`run_id` 按插件+会话隔离；补充去重与并发锁；内置测试套件。
- **1.4.0**：加入推荐链接与统计能力（1.5.0 起改为默认关闭）。
- **1.3.0 及更早**：风险分级、封禁判断、申诉清单、7 天 SOP、复盘模板成型。

## License

[Apache-2.0](./LICENSE)。欢迎 Issue 反馈使用场景与规则建议。

> 本项目不隶属于腾讯 / 微信官方，与官方无关联；「微信」「WeChat」为腾讯公司商标，本文档仅作描述性使用。
