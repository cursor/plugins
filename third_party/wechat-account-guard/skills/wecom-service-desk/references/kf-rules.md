# 企微微信客服接入口径

> 本文件是启发式自查口径，不是企业微信官方标准；涉及官方功能结果以官方说明为准。

## 输入口径

- 必填列：`entry_name、entry_type、owner_staff、queue_rule、transfer_rule`
- 必填列：entry_name（入口名称）、entry_type（入口类型）、owner_staff（负责客服）、queue_rule（排队规则）、transfer_rule（转人工规则）；后三项可空但记缺口。

## 判定口径

行合格 = owner_staff、queue_rule、transfer_rule 三项全部非空；entry_type 无法识别记「类型待标注」提示。

## 分级

合格率 ≥85% 绿、≥60% 黄、否则红。

## 动作库

- 无负责人的入口指定客服或先下线
- 缺排队规则的入口补排队上限与安抚话术
- 缺转人工规则的入口写明触发条件与响应时效
- 按业务线合并同类入口，减少来回切换

## 边界

接入与分流用官方微信客服能力配置；不冒充人工、不承诺满意度提升。
