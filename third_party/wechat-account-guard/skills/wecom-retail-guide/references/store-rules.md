# 企微门店导购口径

> 本文件是启发式自查口径，不是企业微信官方标准；涉及官方功能结果以官方说明为准。

## 输入口径

- 必填列：`store、code_set、guide_task、member_visit_plan、repurchase_reminder`
- 必填列：store（门店）、code_set、guide_task、member_visit_plan、repurchase_reminder（后四项 done/todo/unknown，中文别名均可；可空但记缺口）。

## 判定口径

门店完成度 = 四项 done 数 ÷ 4；空值与 todo 记缺口；unknown 记「待确认」。

## 分级

平均完成度 ≥85 绿、≥60 黄、否则红。

## 动作库

- 缺活码的门店按场景补一店一码与备注规范
- 缺任务卡的门店先上「三件任务」最小版本
- 缺到店方案的门店按会员分层配权益与邀约话术
- 缺复购提醒的门店按消耗周期定提醒节奏

## 边界

活码与离职继承用官方能力；促销由店长确认，不承诺到店复购提升。
