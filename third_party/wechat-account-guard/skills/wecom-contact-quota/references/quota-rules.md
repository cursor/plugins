# 企微额度测算口径

> 本文件是启发式自查口径，不是企业微信官方标准；涉及官方功能结果以官方说明为准。

## 输入口径

- 必填列：`entity、used、limit、monthly_adds、silent_recoverable`
- 必填列：entity（主体）、used（已用）、limit（上限）、monthly_adds（月净增）、silent_recoverable（可回收沉默数）；数值为非负整数。

## 判定口径

使用率 = used ÷ limit；触顶剩余月数 =（limit − used）÷ monthly_adds（monthly_adds 为 0 时标记 unknown）；清理测算 = silent_recoverable 与 used 取小。

## 分级

使用率 ≥95% 红、≥80% 黄、否则绿；limit 为 0 标记 unknown。

## 动作库

- 使用率 ≥80% 的主体本月内启动清理测算或增购评估
- 触顶剩余 ≤2 个月的主体把审批节点提到最前
- 清理名单先人工复核，高价值客户先唤醒
- 多主体方案把数据打通成本与预算一起算

## 边界

上限与政策以企业微信官方说明为准；不代做采购决策、不批量删除客户、不买卖客户资料。
