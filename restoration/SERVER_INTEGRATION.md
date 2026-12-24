# Fortune Dragon 服务器接入

实际工程：`E:\Project\fortune-dragon`。启动与发布入口保持 `/?l=en`，省略语言时默认英文。服务器地址在 `offline-preview/server-config.js` 配置，不通过 URL 的 ao/or 参数传入。美术、声音与宿主资源仍由游戏站点本地提供；业务数据请求访问配置的游戏服务。

## 会话与协议

默认 `mode: 'server'`。由平台使用 `/#accessToken=<游戏会话令牌>` 启动；客户端在原宿主初始化前读取片段，随后将地址整理为 `/?l=en`。后端请求使用 `Authorization: Bearer`，不把令牌放入业务请求 URL。刷新所需令牌与未决请求保存在当前标签页 sessionStorage；缺少会话时显示重新从平台进入的提示，不能以本地假余额代替登录。

`server-protocol.js` 实现文档中的 `game100.fortunedragon.v1`：SpinRequest、NextRequest、ResponseEnvelope 与 google.protobuf.Value。请求及成功响应均为 `application/octet-stream`，没有将 protobuf 外壳内的数据改成 JSON 网络传输。官方定义保存在 `local-data/server/fortune-dragon-v1.proto`。

`server-client.js` 处理 config/state、Spin、next、按局号/原请求号查询、recover-request 与 history。金额按十万刻度整数字符串处理，免费累计奖金先按整数求差再转换显示；币种、投注档位与余额来自服务端。v1.1 的符号映射为服务器 0–6 → 原 Cocos 美术索引 2、3、4、5、6、7、0；服务器线号 0–4 → Cocos 1–5。

普通有奖局在演出回到 Idle 后执行 next 收取。金龙根据 nextAction.cursor 推进所有屏次，最后一次 next 收取。失败保留原 requestId、bet、mode、runtimeEpoch 和 settlementVersion；503/超时先查原请求，不生成第二笔投注。429 按 Retry-After 等待；最终收取失败有退避。匹配的拒付和 backgroundRecovery 依据文档释放占位，省略外层 balance 时保留当前钱包显示，不回退旧快照。

历史面板读取服务器全部游标页并使用原 UI 的日期与页码筛选。当前试玩 history 返回空列表，面板如实显示零条。回放仅使用已收到并缓存的原服务器盘面，或历史接口携带的单屏 outcome；免费局必须具备完整屏次才能回放。v1.1 仍没有只读补齐全部历史屏次的接口，缺失的牌面不会随机补造。

需要离线开发时，可明确将 server-config.js 的 mode 改为 local，再重新构建。服务器模式不会在业务失败时悄悄切换本地结果。

## 验证与构建

- `npm run test:server`：无需访问网络的异常路径、身份核对、金额、免费过程和分页测试。
- `node tools/test-server-protocol.cjs`：使用忽略目录 local 中的已授权试玩会话发送真实二进制请求，会消耗虚拟试玩局数，不用于正式账号。
- `npm run test:startup`：原本地模式启动兼容回归。
- `npm run build:local`：Creator 2.4.14 实际编译并包装 web-desktop；server-config/protocol/client 随构建进入发布目录。
- `npm run deploy:local -- "D:\Program Files\nginx-1.31.8\html\fortune-dragon"`：发布到现有 7466 站点。

浏览器已实测普通投注、必胜中奖连线、金龙 8 屏及最终收取、中奖未收取时刷新恢复、钱包余额和历史空结果。试局 trial-1045-14 的 cursor 0–7 全部演出后，cursor 8 结算，状态回到 Idle，前端错误数组为空。正式钱包拒付、后台资金核对与服务异常使用模拟响应回归，未声称在正式资金环境实测。

会话文件与浏览器联调脚本位于被 Git 忽略的 local/，不得提交令牌。

本轮源码接入分支复查与修复清单见 [SERVER_BRANCH_AUDIT.md](SERVER_BRANCH_AUDIT.md)。倍率演出、免费快照恢复、错误回退和并发余额等遗漏已补齐；范围外及缺失的服务端能力单独列明。

最新符号与中奖线约定以 SERVER_API_REFERENCE_V11.txt 及 SYMBOL_MAPPING_V11.md 为准；早期文档中的旧符号假设已撤销。

## 平台币种显示

初始化时由 `CurrencyCatalog` 请求一次平台公开 `GET /api/v1/resources/currencies`，不携带 Authorization、Token、签名、Cookie 或查询参数，JSON 返回的完整列表只保存在当前页面内存。正式和试玩共用。根据玩家配置的 currency 精确匹配 code，认证初始化的 cc/cs 与 GameInfo.cc 注入原公共金额格式化入口，余额、投注、中奖、钱包及历史界面共享该符号。离线开发模式也通过同一目录读取符号。

未匹配、symbol 为空或接口失败时使用原币种编码；不使用美元默认值或 Intl 推导币种符号。Spin、钱包刷新和历史请求均不重新拉取目录。刷新整页属于新一次初始化。`npm run test:currencies` 验证单次无认证请求、内存复用、未知/失败回退和初始化等待。
