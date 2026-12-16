# 企微系统集成口径

> 本文件是启发式自查口径，不是企业微信官方标准；涉及官方功能结果以官方说明为准。

## 输入口径

- 必填列：`system、direction、fields、sync_mode、frequency、owner`
- 必填列：system（目标系统）、direction（方向：企微→系统/系统→企微/双向）、fields（字段）、sync_mode（同步方式）、frequency（频率）、owner（负责人）；后四项可空但记缺口。

## 判定口径

行完整 = direction 合法 且 fields、sync_mode、frequency、owner 全部非空；direction 无法识别记「方向待确认」。

## 分级

完整率 ≥85% 绿、≥60% 黄、否则红。

## 动作库

- 方向不明的链路先与业务确认价值，再定方向
- 缺频率的链路按时效要求定实时或定时
- 无负责人的链路指定 IT 与业务双负责人
- 双向链路补对账与冲突处理设计

## 边界

集成走官方接口；不破解对接、不超权限同步、密钥不进代码仓库。
