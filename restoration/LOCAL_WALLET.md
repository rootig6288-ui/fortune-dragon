# 本地余额异步完成

本地钱包查询现在通过 APIClient.getWalletBalance 在约 180ms 后回调，返回与 HTTP 钱包相同的数据结构。SettingMenuHelper 的离线刷新也通过异步回调提供本地会话余额，随后执行原 updateBalance 显示流程；在线事件路径保留。数值 0 不再被逻辑或表达式替换为旧余额。

工程源码：assets/scripts/game/SettingMenuHelper.js；本地适配：offline-preview/local-transport.js。构建回调复制当前适配器并生成缓存版本，因此重新 build 后仍生效。

自动检查：test:startup 验证钱包回调异步完成和零余额；test:editor 的 52 项检查通过。实际编译与页面验证记录见 wallet-packaged-validation.json。

补充：以上是底部余额回调验证；钱包面板的无限加载根因及修复见 WALLET_PANEL_FIX.md。面板必须在启动及旋转交易里携带钱包元数据。
