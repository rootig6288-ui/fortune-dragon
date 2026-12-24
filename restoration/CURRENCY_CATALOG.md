# 平台公共币种目录接入

工程：`E:\Project\fortune-dragon`。

- `offline-preview/server-client.js` 新增 `CurrencyCatalog`：初始化时向配置的平台根地址发起一次 `GET /api/v1/resources/currencies`，Accept JSON、credentials omit，无 Token/Authorization、签名、查询参数或请求体；全部列表与 code→symbol 对照仅缓存在页面内存。
- `offline-preview/local-transport.js` 在初始化时创建目录，并等待目录及当前玩家配置，再向原认证数据注入 `cc=玩家 currency`、`cs=平台 symbol`。原 GameInfo 的 `cc` 是显示符号，也覆盖为同一个值，避免二进制样本内旧符号影响画布内投注和中奖金额。钱包、余额、投注、中奖和历史沿用原公共格式化模型，无独立符号表。
- 移除 Intl 货币符号推导，认证 fixture 及其 fixtures.js 内嵌副本删除固定 cs。正式与试玩走同一流程，离线开发模式也使用公共目录；未匹配、空 symbol 或请求失败时原样显示币种编码，不默认美元。
- Spin、钱包刷新、历史及回放均不调用目录；整页刷新是新的初始化。现有美术、金额计算及结算流程不变。

## 验证

- 实际公开接口返回 USD、BRL、BDT；目录直接使用返回的 symbol。实际 GET 检查通过，且 CORS 允许 7466 游戏站点。
- `npm run test:currencies`：单次无认证请求、并发初始化等待、内存复用、平台自定义符号、BDT、未知编码、空符号、网络/HTTP/结构失败回退、原认证及 GameInfo 旧符号覆盖均通过。
- `npm run test:server`：30 项通过，含钱包刷新及多次 Spin 路径不重复请求币种目录。
- `test:startup` 10 项、`test:presentation` 8 组、`test:editor` 52 项通过。桌面/移动构建回调校验均通过，旧回调清除和新的包装脚本生效。
- Cocos Creator 2.4.14 完整实际编译成功；最终外层接入脚本重新包装并发布至现有 7466，源码与发布产物比对通过。入口 `/?l=en`，默认英文。
- 本轮未完成浏览器界面验收：浏览器工具返回任务空间已结束的 hard stop，未重新接管、未绕过，未声称在页面逐项实测。公开接口/CORS 与初始化、金额展示数据入口通过可执行测试验证。临时试玩会话文件在忽略目录 local/，报告不含令牌。

自动证据：`restoration/currency-catalog-tests.json`、`currency-catalog-live.json`、`server-bridge-tests.json`。生成 JSON 按既有规则忽略。
