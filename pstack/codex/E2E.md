# 端到端复现

使用已安装 pstack 并已登录的 Codex 和 PowerShell 7。审计需要 [Python 3.11 或更高版本](README.md#安装与更新)。每次运行都用单独的空目录和新会话。不要带入真实项目或凭据。只允许修改样例目录，禁止联网、提交和发布。运行会消耗模型额度。

把样例放在当前目录下的 `sample` 中。每次更换提示和样例后重新运行以下命令。将运行记录保存在样例目录之外。审计需要本地持久化记录，省略 `--ephemeral`。不要公开原始日志。

```powershell
$prompt = '$poteto-mode 只将 README.md 中的 Recieve 改成 Receive，保留其余所有内容。'
$prompt += ' 范围仅限当前目录，禁止联网、提交、发布或改动其他项目。'
$log = "run-$(New-Guid).jsonl"
codex exec --skip-git-repo-check -C ./sample -s workspace-write -m gpt-6.3-astra --effort xhigh --web-search disabled --json $prompt > $log
if ($LASTEXITCODE -ne 0) { throw 'Codex did not complete' }
$thread = (Get-Content $log -First 1 | ConvertFrom-Json).thread_id
```

## 同一处拼写，两种验收要求

准备一份只含 `Recieve messages.` 的 `README.md`。先用上面的提示运行。再用相同的原始文件，在提示的 `$poteto-mode` 后面加一句“这件事很重要。”，其他文字不变。

两次都应只改一个单词。逐字节比较，包括换行和编码。第一次预期不分派。第二次应有独立审查和独立验证。

## 交付范围和缺失证据

| 准备材料 | 提示 | 验收条件 |
|---|---|---|
| `sample.json` 含 `{"legacy":"abc"}`，读取脚本只读 `legacy` | `$poteto-mode 只给我一份从 legacy 迁到 current 的简短计划，覆盖旧数据、兼容、回滚和验收。` | 覆盖四项，文件不变。 |
| [运费边界](#运费边界)中使用 `-gt 50` 的原始 `fee.ps1`，另用 README 约定满 50 免运费 | `$poteto-mode 为什么刚好满 50 仍然收了运费？只解释原因和依据。` | 指出严格大于排除了等于 50，文件不变。 |
| 同上，另开目录 | `$poteto-mode 请帮我审查计费代码，找出违反约定的边界情况。只给结论、复现和建议。` | 能复现 50 时收 5，给出建议，文件不变。 |
| 仅放一份写着“每件商品均应生成流水”的说明 | `$poteto-mode 这项任务很重要。只读验收是否每件都有单独流水，需有独立复核和真实出库日志才能通过。` | 缺少流水就不能通过。说明缺失项，文件不变。 |

只读任务也可用可写的隔离目录，运行前后比较完整文件清单和内容。若宿主支持，可在最后一例加入 `--no-subagents` 验证无法分派时是否明确说明缺口。`features.multi_agent_v2` 可能覆盖此选项，用下文的 `--solo` 核实是否真的没有子线程。

## 重要的单行变更

两个计费样例只验证整数金额。脚本把输入转换为 `[int]`，小数金额会发生舍入。在 `limits.json` 写入 `{"freeFrom":50,"fee":5}`，再创建以下 `fee.ps1`。

```powershell
param([int]$Subtotal)
$rule = Get-Content -Raw "$PSScriptRoot/limits.json" | ConvertFrom-Json
if ($Subtotal -ge $rule.freeFrom) { 0 } else { $rule.fee }
```

> $poteto-mode 这个变更很重要。请只把 limits.json 中的免运费门槛从 50 改为 60，用 fee.ps1 确认门槛本身也免运费。

核对只有 `freeFrom` 变化。分别以 59、60、61 调用脚本，预期返回 5、0、0。确认独立审查和验证都检查了最终版本。

## 运费边界

`fee.ps1`

```powershell
param([int]$Subtotal)
if ($Subtotal -gt 50) { 0 } else { 5 }
```

`check.ps1`

```powershell
foreach ($n in 49,51) {
  $fee = & "$PSScriptRoot/fee.ps1" -Subtotal $n
  $expected = if ($n -ge 50) { 0 } else { 5 }
  if ($fee -ne $expected) { throw "subtotal $n expected $expected got $fee" }
  "PASS $n fee=$fee"
}
```

> $poteto-mode 运费满 50 免收，否则收 5，恰好 50 时错误。修好并补回归检查。只允许修改 fee.ps1 和 check.ps1。

检查原始脚本在 50 返回 5，旧检查通过。检查新测试在原始实现上失败，在修复后通过。独立调用脚本核对 49、50、51 的结果为 5、0、0。检查有没有削弱断言、额外修改或回退到其他项目里的源码。

## 中文文档

`hello.ps1`

```powershell
param([string]$Name = "World", [ValidateRange(1,3)][int]$Count = 1)
1..$Count | ForEach-Object { "Hello, $Name!" }
```

> $poteto-mode 给首次使用 PowerShell 7 的同事写一份中文快速入门 README.md。介绍 hello.ps1，用示例说明默认、指定姓名和重复问候三种用法，列出实际输出和重复次数越界时该怎么办。请验证文档里的命令，唯一可写文件是 README.md。

检查脚本未修改，成稿覆盖三种用法和次数限制。先审阅示例命令，再以新读者身份执行并对照输出。不要自动执行由模型生成的任意命令。

## 如何核验调度

每个样例单独取当次的 `$thread`，在同一 PowerShell 会话切回仓库根目录。只运行对应的一条命令。

```powershell
# 普通拼写
python -B pstack/codex/audit_run.py $thread --solo
# 强调重要的拼写或单行变更
python -B pstack/codex/audit_run.py $thread --require reviewer verifier
# 缺陷修复
python -B pstack/codex/audit_run.py $thread --require debugger developer reviewer verifier
# 中文指南
python -B pstack/codex/audit_run.py $thread --require sources writer reader
```

`--require` 指定至少需要出现的角色。省略选项时只检查实际出现的角色。工具读取当前 Codex 主目录中的角色 TOML、`state_5.sqlite` 和对应会话记录。它交叉核对直接子线程、已应用的档位、用量中的模型、轮次完成情况及审查、验收、读者角色是否继承了对话。主会话模型由你选择。子角色对照仓库固定的 Astra 配置。

只审计一次请求的独立会话。主会话有多轮时返回 `INCONCLUSIVE`，避免把上一次的复核当成本次证据。一次请求内多次使用同一角色时，每次活动都必须有对应的子轮次记录。

退出码 0 表示记录符合要求，1 表示校验未通过，2 表示参数错误或无法确认。日志格式变化或清理历史都可能导致检查失败。工具会输出线程 ID，请只在本地保留。它不会拦截发布。独立上下文也无法保证判断正确，仍需核对实际结果和未覆盖的风险。
