# pstack for Codex · 质量优先

在同一份 pstack 源码上生成 Codex 用户级安装。原始 Cursor 技能和 Claude Code 生成目录保持不变。适配逻辑在 [install.py](install.py)，模型与职责在 [agents](agents)，分派和验收规则在 [CODEX.md](CODEX.md)。

## 安装与更新

需要 Python 3.11+，以及支持自定义子代理的 Codex。先检查当前账户能否选择 GPT-6.3 Astra。以下命令在仓库根目录运行。

```sh
git switch codex-quality
python -B pstack/codex/test_install.py -v
python -B pstack/codex/install.py
```

可先用 `--home ./preview` 生成独立预览。实际安装目标是 `$CODEX_HOME`，默认 `~/.codex`。安装器写入 `skills/pstack` 和 `agents/pstack-*.toml`。同名目标内容不一致时默认停止。确认已有改动后，使用 `--replace` 备份旧目标并升级。备份位于 `pstack-backups/<id>`，每次仅备份发生变化的目标。重复安装相同内容不会再写入。

回退时关闭使用这些角色的会话，将需要回退的目标移出技能和角色目录，按原相对路径恢复对应备份。首次安装的新增角色没有旧副本。保留其他配置。安装器不会修改全局 config.toml，也不会改动 Cursor 规则。

## 使用

日常和重要任务都用 `$poteto-mode`，无需切换模式。安装器从 8 份角色 TOML 生成入口中的分工表。执行时按任务选择角色，修改 TOML 后重新安装即可同步表格。主会话推荐 GPT-6.3 Astra 和 XHigh，技能无法切换已经开始的主会话。CLI 示例：

```sh
codex -m gpt-6.3-astra -c 'model_reasoning_effort="xhigh"'
```

- `$poteto-mode 复现这次回归，先补失败测试，再做最小修复，独立验收。`
- `$technical-writing 按照这个版本的实现编写中文快速入门，让读者实际执行示例。`
- `$setup-pstack 检查已安装的角色和模型设置。`

60 个技能使用显式调用。主入口保留 22 套流程。Codex 版在生成时替换模型指令和入口帮助，其他 Cursor 专用操作按路由文件映射或报告缺失。没有安装 Cursor 外部插件、Bun、第三方模型或后台自动化。主代理可以显式委派，角色自身不再分派。角色描述不构成权限隔离。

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

[端到端复现步骤](E2E.md) 使用两个一次性小项目。运行会消耗模型额度。离线单元测试无需登录。合并上游后，先检查技能数量、章节结构、角色参数和生成后的操作说明，再跑回归。上游变更若打破适配假设，应更新转换和测试后再安装。

[Codex 子代理文档](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [上游 pstack](https://github.com/cursor/plugins/tree/main/pstack) · [MIT 许可](../LICENSE)
