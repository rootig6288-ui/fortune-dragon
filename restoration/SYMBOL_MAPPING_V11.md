# 发财龙 v1.1 符号与中奖线修复

工程：`E:\Project\fortune-dragon`。已阅读当前浏览器中的发财龙接口文档 v1.1，摘录见 `SERVER_API_REFERENCE_V11.txt`。

## 根因与修复

旧接入层将服务器 0 当作 WILD、6 当作铜钱，且配置和适配层分别维护转换表，与 v1.1 不符。原 Cocos 美术索引本来就与服务器编号不同，不能直接把服务器编号当作美术索引，也不能减 1。

现在 `offline-preview/server-client.js` 只维护一份 `SYMBOLS`：服务器 0/1/2/3/4/5/6 分别绑定原美术 2/3/4/5/6/7/0（金元宝/红包/灯笼/炮竹/中国结/铜钱/WILD）。`symbolArt` 对整数编号直接查表，0 合法；不使用真值兜底。

`presentOutcome` 统一处理普通、必胜、免费、恢复和回放：按原 `board[row][column]` 绑定屏幕相同位置。Cocos 内部数组索引为 `column*3+row`，只是存储布局；已用节点世界坐标重建屏幕三行，确认视觉位置没有转置或倒序。最终盘面不重新生成。中奖位置来自服务器 `lines.rows`，服务器线号仅在交给原 1–5 线号 UI 时加 1。计奖符号不覆盖原盘面，WILD 高亮仍使用 WILD 美术。

`offline-preview/server-config.js` 移除重复 symbolMap；`offline-preview/local-transport.js` 的历史详情与回放也通过同一个转换函数。仅缓存实际收到的服务器帧，免费局缺任一屏则拒绝完整回放，不编造盘面。恢复不确定响应时查询原请求和最新余额，不重复投注。

JSON 显式编码选项与默认 Protobuf 共用相同呈现逻辑，协议字段未修改。保留原美术、Spine、连线、音效和交互。未修改服务端协议、投注金额、派奖、倍率或结算公式。早期“服务端与原客户端基础分不一致”的判断基于旧符号假设，现已撤回；更正映射后捕获样本全部匹配原基础分，无需改服务端赔率。

## 实际验证

| 场景 | 结果与证据 |
| --- | --- |
| 用户真实案例 2208090000020259 | 原 Cocos 场景逐格为 WILD/结/结、WILD/结/结、结/WILD/铜钱；实际调用第 1、2、5 条线，2 倍，派奖 3.60；WILD 高亮不被计奖符号替换。13 次音效调用，无应用错误。`v11-real-case-browser-validation.json`，截图 `../local/v11-real-case-fixed.png`。案例未提供完整原始交易/投注，金额环境为明确标记的隔离夹具，未伪称取回原局完整响应。 |
| 普通旋转 | 实际发布页面、真实 Protobuf 接口，trial-1053-1 至 3，中奖及无奖盘面逐格通过。 |
| 必胜 | trial-1053-4 至 7；含 WILD、中奖线及免费触发；逐格通过。 |
| 金龙免费每屏 | trial-1053-4 的 cursor 0–7 共 8 屏全匹配；cursor 8 收取后 Idle，无未决请求。 |
| 自动旋转 | trial-1053-8 至 10，原自动旋转流程连续 3 局，全匹配。 |
| 快速旋转 | trial-1053-5 原快速停止、6 原 Turbo，全匹配。 |
| 跳过动画 | 完整免费局回放总赢分阶段调用原 SkipHandler 触摸处理，真实订阅回调触发 1 次，回到 Idle；没有业务请求。普通小奖没有跳过订阅，不将其误计为跳过测试。 |
| 刷新/未完成回合恢复 | 免费 cursor 2 暂停后刷新，同局号、同 requestId 恢复，从余下屏次完成；缓存完整 8 屏，没有新 spins；最终余额来自服务器。`v11-protobuf-resume-validation.json`。 |
| 已受理响应丢失 | trial-1053-11 模拟仅丢弃已成功响应，查询原 requestId 恢复；只有 1 次 spins POST/受理，无重复投注，零奖盘面仍完全一致。`v11-lost-response-validation.json`。 |
| 历史详情及盘面回放 | 捕获的原免费局 8 屏完整回放逐格通过，原中奖位置一致，回放过程中服务器 trace 增量为 0。试玩 history 返回空且旧局查询提示只保留最新局，因此仅在测试页面用缓存的真实帧和标记的历史列表元数据夹具打开 UI；未宣称历史接口已返回该记录。`v11-history-replay-validation.json`。 |
| 正式与试玩 | 正式案例按用户提供的真实数据在原场景回归；连续真实请求均使用虚拟试玩账号 1053/1054。未使用正式资金账号连续投注，此项正式环境端到端验证仍未执行。 |
| JSON/Protobuf | Protobuf 浏览器真实连续 11 局、18 个不同盘面，共 162 格全部通过；JSON 独立试玩账号 basic/sure_win 各 1 局真实请求通过，含 429 原请求重试。固定同数据 JSON/二进制解码各模式和全部免费 cursor 回归通过。`v11-json-live-validation.json`。 |
| 图标/高亮/连线 | 真实案例检查 Sprite/Spine 资源名 s_wild、h2_ribbon、h1_coins；实际高亮位置与服务器 rows 相同。全部 7 图标与 5 线号自动断言通过。 |

前端观察器最初对无中奖线的响应调用 forEach，造成一次测试采样错误，已修复采样器并重新采样验证；这不是产品异常，保留在 instrumentationIssues 中。其余测试采样 issues 和应用 errors 均为空。

## 自动检查与构建

- `npm run test:server`：29 项。
- `npm run test:presentation`：8 组，含全部符号、合法 0、五条线、WILD 不覆盖、JSON/Protobuf、完整回放、会话持久化、恢复不重复记账。
- `npm run test:startup`：10 项；`test:multiplier-strip`：5 项；`test:editor`：52 项，0 引擎校验错误。
- `node tools/audit-server-payouts.cjs`：捕获样本与原基础分兼容，无差异。
- Creator 2.4.14 实际完整构建完成，3939 文件、87170455 字节（83.13 MiB）；发布到现有 Nginx 7466，发布源码脚本与工程一致且带内容哈希。入口仍 `/?l=en`，省略语言默认英文。资源由本站提供，业务请求使用已配置的游戏服务器。

核心修改：`offline-preview/server-client.js`、`offline-preview/server-config.js`、`offline-preview/local-transport.js`。新增/更新回归工具：`tools/test-server-presentation.cjs`、`tools/encode-test-envelope.cjs`、`tools/test-server-state.cjs`、`tools/test-server-protocol.cjs`、`tools/audit-server-payouts.cjs`；真实案例与基础分对照位于 `local-data/server/`。`HorizontalMultiplierHandler.js` 的龙珠两侧倍率修复属于此前工作，本轮保留并回归。

会话令牌及临时浏览器脚本仍在忽略目录 local/，报告不含令牌。浏览器逐格 JSON 证据位于本机 restoration/v11-*.json（生成产物按既有规则忽略）。
