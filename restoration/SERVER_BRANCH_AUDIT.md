> 更正：本文早期关于服务端符号编号和赔率差异的判断基于旧的错误映射。v1.1 已确认 0=元宝、1=红包、2=灯笼、3=炮竹、4=中国结、5=铜钱、6=WILD；按该映射复核，原捕获样例的基础分与原客户端一致，不应改服务端赔付。最新结论见 SYMBOL_MAPPING_V11.md。

# 服务器接入分支复查

本轮检查实际工程 `E:\Project\fortune-dragon`，以现有接口文档、Cocos 的 GApiClient / GRequestApiState / IdleState / FreeSpinGameState / GPrizeState / BaseUIHelper / GSlotTransactionModel / GSlotSystemModel / SureWinModel，以及服务器适配层为依据。

## 已发现并修复

| 源码分支 | 原有遗漏或风险 | 本轮修复与证据 |
| --- | --- | --- |
| 有奖且带倍率 | server-client 将 mf.ms 全部设为 false，原 BaseUIHelper.checkIfGotMultiplier 一直跳过飞入分支 | 按有效 2/5/10 倍填充标志；实际金龙三次选取 2、3、3 个倍率，触发 8 次 moveAndScaleMultiplier，cursor 8 收取并回到 Idle |
| 免费局中途刷新 | cursor 大于 0 时缺少 previous，仍按普通进入状态映射并携带付费成本 | 根据服务器 cursor 恢复 st=2；启动快照不重复播放累计奖金、不再次扣费，下一屏继续按累计奖金求差 |
| 事务错误后的 fallbackRequest | GRequestApiState 指定 getGameInfo 回退，但适配器只有第一次启动等待服务器，后续可能复用旧 round | 后续 getGameInfo 先 resync 原未决请求和 state，再更新原 Cocos 数据源；断网测试中 Retry 仅 GET state，回到 Idle，没有新增 Spin |
| 旧离线存档 | 清空 savedSession 时未清空 freeRemaining/freeTotal/freeWin | 服务器启动与快照隔离旧免费状态；旧存档注入回归通过 |
| 后台恢复与已关闭请求 | spin 的前置 recover 清除 pending 后可能在同一次重试继续生成新请求 | 恢复完成先返回已核对结果，等待下一次明确开局操作；测试断言该调用无新 POST /spins |
| next 超时查单 | 没有核对 GET 返回的局号一定等于此次 next 的局号 | accept 增加 expectedId，身份不符时保留原局并拒绝更新 |
| 钱包查询与收取并发 | 较早的 state 请求晚返回，可覆盖刚收取的新余额或游标 | 用本地状态修订号丢弃过期响应，防止余额回退；空 activeRound 清理没有未决责任的旧完成局 |
| 网络直接断开 | 只处理 AbortError 和 5xx，fetch 的连接失败未立即进入原请求恢复 | 显式 NETWORK_ERROR，沿原 requestId 查单、recover-request；未收到可播放结果时回到状态恢复流程 |
| 模式与功能开关 | 原 gcs.swf 沿用离线模板，没有使用 config.modes | 把服务端 sure_win 可用性接入原 SureWinModel；可选 modes 缺省按当前双模式协议兼容 |
| 回调异常 | then(success).catch(error) 会捕获 success 中下游回调的异常，可能再次调用同一 Cocos 回调 | 转换错误单独处理，成功/失败回调各只有一个调用出口 |
| 初始临时断网 | ready 一次失败后原宿主反复消费同一个失败 Promise，恢复网络后仍需手工重启 | config/state 的临时故障最多三轮安全读取重试；最终失败页提供 Retry，认证失败不自动循环 |
| Retry-After | 仅识别数字秒，HTTP-date 或缺失值可能导致错误间隔 | 同时解析秒数与 HTTP-date；缺省等待 1 秒，最终收取保留指数退避 |

## 接入路径核对

| 功能 | 源码入口/状态 | 服务器路径/处理 |
| --- | --- | --- |
| 启动、配置、币种、余额 | 原宿主登录兼容、APIClient.getGameInfo、DataSource | GET config + state；静态宿主与资源仍在本地，业务余额不使用离线初始值 |
| 普通、必胜、自动、极速投注 | GApiClient.spin → requestEngine(v4/Spin) | POST spins，使用 config 档位、mode 与冻结的请求参数；自动与极速复用同一入口 |
| 连线、倍率、奖项大小 | GSlotTransactionModel → GPrizeState / BaseUIHelper | outcome 按已确认符号映射，线号 +1，有效倍率标志驱动原演出；奖项阈值由原展示逻辑消费奖金 |
| 免费首屏、逐屏、提前结束 | NormalGameState / FreeSpinGameState | 首屏来自 spins，后续使用原局 nextAction.cursor；freeRemaining=0 转最终收取，不硬凑八屏 |
| 普通有奖、免费最终收取 | 原演出结束后 Idle | next；单次并发合并，失败退避，后端余额确认后更新钱包 |
| 已知局与丢失响应 | Client.next / recover / resync | GET rounds/{id}、GET rounds/by-request、POST recover-request；不换请求号重投 |
| 明确拒付、后台资金核对 | accept + verifyRound | 匹配原请求/金额/账户/币种后按 canDiscardPending 或 backgroundRecovery 释放占位，缺失 balance 不使用旧快照覆盖 |
| 钱包面板、刷新余额 | APIClient.getWalletBalance、原 GameWallet/RefreshWallet 桥 | GET state，保持零余额与错误回调 |
| 历史日期、汇总、分页 | 原 BetSummary/BetHistory 请求桥 | history 游标翻页、去重，交回原日期/页码筛选；没有 outcome 的记录保留摘要，不捏造牌面 |
| 完整历史回放 | 原 BetReplay | 当前协议没有只读全部历史屏次接口；服务器模式拒绝旧本地回放，仍属于接口能力缺口 |

## 范围与限制

- 当前游戏协议的八类业务接口都有接入调用路径；回放接口缺失不是已经接通。
- 公共 Game100 品牌动图是独立展示资源，当前未挂载到原游戏界面；它不参与投注、余额、收取和恢复。
- 原宿主的官方站点牌局校验、其他钱包/充值与大厅导航没有对应的本服协议，不能把原站静态入口算作新服务已接入。
- 本轮异常路径与状态测试 23 项、接入桥测试 6 项通过；编辑器检查 52 项通过。测试命令：npm run test:server、npm run test:startup、npm run test:editor。
- 浏览器的真实虚拟试玩验证和单次故障注入证据见 server-branch-browser-validation.json。正式钱包拒付、后台资金核对、已关闭请求、游标身份错误与竞态通过模拟响应回归；没有动用正式资金。
- 此清单核对的是可达业务路径及协议转换，不等于混淆源码所有语句分支 100% 覆盖。

## 原客户端基础分为准

用户已确认使用原客户端基础分：百搭龙 100、元宝 50、红包 25、灯笼 10、鞭炮 5、中国结 3、铜钱 2。前端原赔率表保留，完整映射已存入 local-data/server/original-payouts.json。

已捕获的服务端样例中，灯笼返回线分 5，原客户端应为 10；金龙中国结返回线分 2，原客户端应为 3。服务器金额仍按这些回包计算，不能靠前端改显示值解决资金差异。需要在后端计分和结果数据生成处对齐这套基础分；当前工程不包含该后端源码，尚未改到服务端。复核命令 node tools/audit-server-payouts.cjs，结果见 server-payout-contract-validation.json。

新发布页六次必胜普通局已完成收取并回到 Idle，前端错误为空；普通两次自动旋转已实测。免费中途恢复本轮通过模拟回包与启动快照回归，未把未触发到的浏览器刷新场景算作已实测。
