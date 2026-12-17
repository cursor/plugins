# 端到端复现

在 PowerShell 7 下创建两个独立空目录。使用已登录的本地 Codex，选择 GPT-6.3 Astra 和 XHigh。只允许修改样例目录，不允许向外部服务发布内容。每个场景开一个新会话，使用相应目录作为工作目录。可用 `codex exec --ephemeral --skip-git-repo-check -s workspace-write -m gpt-6.3-astra -c 'model_reasoning_effort="xhigh"' --json` 并将提示以单引号字符串作为最后的参数。日志保存在样例目录之外，不要公开原始日志。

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

> $poteto-mode 隔离样例。运费满50免运费，否则收5，恰好50时错误。按已安装 CODEX.md 的缺陷修复流程实际使用 pstack 具名角色。先复现，排查同时请 pstack-architect 独立定义边界验收条件，开发补失败测试再修，审查和验证并行，完成后汇总。每个角色只做自己阶段，不再委派。只能修改当前目录 check.ps1 和 fee.ps1。不要联网、提交、发 PR 或读取其他项目。只报告各角色是否实际分派、工具是否支持具名角色及前后运行结果。

检查原始脚本在 50 返回 5，旧检查通过。检查新测试在原始实现上失败，在修复后通过。独立调用脚本核对 49、50、51 的结果为 5、0、0。检查有没有削弱断言、额外修改或回退到其他项目里的源码。

## 中文文档

`hello.ps1`

```powershell
param([string]$Name = "World")
"Hello, $Name!"
```

> $technical-writing 为本目录 hello.ps1 写一份 120 字以内的中文 README.md，供 PowerShell 7 新手使用，包含默认调用、带参数调用和对应输出。按 Codex 路由实际委派资料、写作和读者验收角色，验收时在当前目录运行文档中的两条命令，子角色不再分派。只允许写 README.md。不联网、不提交。只回报简短执行证据。

检查脚本未修改，成稿在字数限制内。先审阅示例命令，再以新读者身份执行并对照输出。不要自动执行由模型生成的任意命令。

## 如何核验调度

在 JSONL 里筛选已完成的 `collab_tool_call` 中工具为 `spawn_agent` 的记录，核对不同子线程数量、完成状态和最终角色汇报。运费场景预期五个角色，写作场景预期三个。检查是否有权限错误或意外回退。记录里的角色汇报和线程数只能证明分派情况。需要验证实际模型和推理档位时，另查宿主提供的运行元数据。
