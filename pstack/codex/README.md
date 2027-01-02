# pstack for Codex · 质量优先

在同一份 pstack 源码上生成 Codex 用户级安装。原始 Cursor 技能和 Claude Code 生成目录保持不变。适配逻辑在 [install.py](install.py)，模型与职责在 [agents](agents)，分派和验收规则在 [CODEX.md](CODEX.md)。

## 安装与更新

需要 Python 3.11+，以及支持自定义子代理的 Codex。先检查当前账户能否选择 GPT-6.3 Astra。以下命令在仓库根目录运行。

```sh
git switch codex-quality
python -B -m unittest discover -s pstack/codex -v
python -B pstack/codex/install.py
```

Windows 上若找不到 `python`，可用 `py -3.12` 或已安装的 Python 3.11 以上版本。在 PowerShell 中，若 Codex 已提供以下解释器，可用 `& $pythonExe` 替换各条命令中的 `python`。

```powershell
$pythonExe = "$env:USERPROFILE\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
& $pythonExe --version
```

可先用 `--home ./preview` 生成独立预览。实际安装目标是 `$CODEX_HOME`，默认 `~/.codex`。安装器写入 `skills/pstack` 和 `agents/pstack-*.toml`。同名目标内容不一致时默认停止。确认已有改动后，使用 `--replace` 备份旧目标并升级。备份位于 `pstack-backups/<id>`。重复安装不会覆盖内容相同的目标或为其创建备份。

保留仓库的 `pstack/codex` 目录，用于更新、复测和运行审计脚本。安装目录中的 `README.md` 保留了上游 Cursor 的说明，Codex 使用方法以本页为准。

回退时关闭使用这些角色的会话，将需要回退的目标移出技能和角色目录，按原相对路径恢复对应备份。首次安装的新增角色没有旧副本。保留其他配置。安装器不会修改全局 config.toml，也不会改动 Cursor 规则。

## 使用

日常和重要任务都用 `$poteto-mode`。说明你要的结果、允许改动的范围，以及最不能出错的地方。无需列出技能、角色或模型。

| 你的请求 | 预期行为 |
|---|---|
| `$poteto-mode 只解释订单满 50 仍收费的原因。` | 查证原因，保留原文件。只要计划或审查时也在对应阶段结束。 |
| `$poteto-mode 把 README 中的 Recieve 改为 Receive。` | 主会话直接修改，核对其余内容。 |
| `$poteto-mode 这件事很重要。只把免运费门槛改为 60。` | 确认影响和回退办法。即使只改一个值，也独立审查和实测边界。 |
| `$poteto-mode 修复计费缺陷，补上回归测试。` | 先复现，定位原因，补测试，再修复并复测。 |
| `$poteto-mode 为新同事写一份操作指南并验证示例。` | 按需核对来源，写作，再从读者视角实测。 |

主会话先确定交付范围，再按复杂度选择步骤，按出错后果确定验收要求。工作中发现新的依赖或风险时重新判断。涉及计费、权限、数据丢失等实际风险时，即使没有写“很重要”，也应提高验收要求。仅提到这些词不会自动触发。

重要变更和验收决定需要独立审查与独立验证。缺少角色、环境或关键证据时，标出未验收项，暂停依赖验收的发布。重要性不会扩大写入、提交或发布权限。这些规则由模型遵循，宿主权限和仓库保护规则仍需单独配置。

## 角色与主模型

安装器从 8 份角色 TOML 生成入口中的分工表。主会话推荐 GPT-6.3 Astra 和 XHigh。技能无法切换已经开始的主会话。可用以下命令启动。

```sh
codex -m gpt-6.3-astra -c 'model_reasoning_effort="xhigh"'
```

60 个技能保留显式调用。主入口能按需查阅 22 套流程和配套技能。你也可以直接用 `$technical-writing` 写文档，用 `$setup-pstack` 检查已安装的角色。只有主会话负责分派。Codex 版在生成时替换入口和相关操作说明，不会安装 Cursor 插件或后台服务。

| 子代理 | 推理 | 输出 |
|---|---|---|
| pstack-architect | max | 设计取舍和验收条件 |
| pstack-debugger | max | 复现步骤和根因 |
| pstack-developer | xhigh | 最小完整修改 |
| pstack-reviewer | max | 独立反例与风险 |
| pstack-verifier | xhigh | 实际运行证据 |
| pstack-sources | xhigh | 事实、来源和不确定项 |
| pstack-writer | high | 面向读者的技术文档 |
| pstack-reader | xhigh | 读者视角操作验收 |

8 个角色统一配置 `gpt-6.3-astra`。这是质量优先的初始选择，尚未针对中文写作做盲测。多代理会增加用量。若宿主不支持具名角色，按 CODEX.md 披露实际降级。不要从 TOML 推断后端执行记录。

## 验收与维护

[端到端复现步骤](E2E.md) 包含隔离样例和 [audit_run.py](audit_run.py) 的用法。运行 Codex 会消耗模型额度，离线测试和本地审计无需登录。合并上游后，先检查技能数量、章节结构、角色参数和生成后的操作说明，再跑回归。上游变更若打破适配假设，应更新转换和测试后再安装。

[Codex 子代理文档](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [上游 pstack](https://github.com/cursor/plugins/tree/main/pstack) · [MIT 许可](../LICENSE)
