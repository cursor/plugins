# 企微工单 SLA 口径

> 本文件是启发式自查口径，不是企业微信官方标准；涉及官方功能结果以官方说明为准。

## 输入口径

- 必填列：`ticket_id、dept、status、age_hours、sla_hours、escalated`
- 必填列：ticket_id、dept、status（处理中/待响应/已完成，open/closed 别名均可）、age_hours（已耗时）、sla_hours（时限）、escalated（yes/no）。

## 判定口径

超时 = 未完成且 age_hours > sla_hours；临期 = 未完成且 age_hours > 80% sla_hours；升级缺失 = 超时且 escalated 为 no；达标率 = 时限内完成 ÷ 全部。

## 分级

超时占比 >10% 红、>0 黄、0 绿。

## 动作库

- 超时工单当日升级并同步客户预期
- 升级缺失的工单补升级动作并写进规则
- 临期工单优先处理，避免新增超时
- 按部门对比达标率，薄弱部门进周会复盘

## 边界

SLA 数值由业务共识确认；赔付由售后负责人确认，本 Skill 不代定口径。
