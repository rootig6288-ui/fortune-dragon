# 本地场景与重跑说明

已接入并实际运行原始前端流程，证据见 [BRANCH_AUDIT.md](BRANCH_AUDIT.md)。本文件不再使用早期“只有数据入口”的进度结论。

浏览器控制台：

```javascript
__LOCAL_RESTORE__.enqueue('lose', 'small-win', 'win', 'multiplier', 'sure-win', 'big-only', 'mega-win', 'big-win');
```

每个 Spin 消费一个用例。排队不会绕过原控制器；从界面点旋转或用原组件 `cc.find('Canvas').getComponent('Main').generalControllers.spinButtonController.clickCallback(0)` 触发。

| 场景 | 本地结果 |
|---|---|
| lose / tease | 无中奖；tease 进入原提示演出 |
| small-win / win | 小奖 / 中等奖，按原符号赔率一致构造 |
| multiplier | 5 倍倍率、原倍率滚动与收集 |
| sure-win | 使用原 Sure Win 费率与保证中奖结果；实际 UI 开关也已运行 |
| big-only / mega-win / big-win | Big / Mega / Super Mega 各档结束与过渡 |
| free-entry | 进入 8 次 Fortune Spins；随后每次自动递减，免费扣款为 0 |
| free-step / free-exit | 续免费步骤 / 结束免费状态，用于固定测试顺序 |
| insufficient / timeout | 原 shell.Error 协议，扣款前报错；实际重试、弹窗、恢复已验证 |
| raw | `{type:'raw',data:{...}}` 注入完整协议字段，继续经过原模型和状态机 |

```javascript
__LOCAL_RESTORE__.enqueue('free-entry'); // 原状态机自动运行完 8 次，不必人工调用 8 次旋转
__LOCAL_RESTORE__.setBalance(0);        // 验证真实余额不足：等原重试结束弹窗出现
__LOCAL_RESTORE__.setBalance(100000);   // 再点原 Retry 按钮验证恢复
__LOCAL_RESTORE__.snapshot();
__LOCAL_RESTORE__.getHistory();
__LOCAL_RESTORE__.resetSession();       // 清除当前会话持久化，刷新后重新初始化
```

只注入一次 insufficient/timeout 时，原客户端可能自动重试成功；要验证最终错误弹窗应设余额为 0，不能把一次注入错误当作弹窗路径已通过。

raw 捕获数据的 sid/psid 会映射为当前本地连续事务号，防止重复使用捕获 ID 卡住原事务状态机。原始响应的符号、中奖线、奖金与状态字段继续交给原逻辑处理；最终构建已验证重复捕获 ID 的正常化及完整结算。

Spin 费用为 betSize × betLevel × 5，Sure Win 再乘原配置的 5；免费步骤费用为 0。倍率原始协议是 `[2,5]` / `[2,5,10]` 等列数据，由原 HorizontalMultiplierHandler 展开，不是手动填 9 个已展开符号。符号 1 是未使用的 Scatter，原版没有对应中奖 Spine，测试使用原版有效符号 0、2–7。

历史使用原 BetHistoryItemModel 结构。日期范围 dtf/dtt、批次 bn、每批 rc 均实际处理；40 条本地历史夹具已在原界面加载 15+15+10 条并停止。桌面原交互需到底后继续滚动拉起加载，不是刚到列表底部就自动立即请求。

余额、剩余免费次数、最后响应和历史保存在 localStorage；刷新使用原 DataSource.overwriteGameInfo 入口恢复缓存和模型。回放时交还原 replay 请求实现，不生成新 Spin、不扣本地钱包。可用 `localSession=qa-name` 隔离测试存储。

运行检查（父目录）：

```powershell
npm run verify
npm run verify:types
npm run verify:source
npm run test:local
```

真实引擎用例脚本在父目录 `restoration/runtime-matrix.js`、`runtime-extended.js`、`runtime-symbols.js`。这些脚本只触发原组件并记录原方法调用；等待 Normal Game State / Idle State 和演出完成，不以本地回调收到响应作为结束。
# 2026-12-15 全面复查补充

已补齐免费累计 `aw`、免费历史回合归组及原历史 Replay All 本地协议；实际原界面三步回放自动退出且钱包、投注次数不变。新增 24 个渲染场景、7 个符号弹层、6 个生命周期检查。详细证据与覆盖边界见 [FULL_SOURCE_AUDIT.md](FULL_SOURCE_AUDIT.md)。

