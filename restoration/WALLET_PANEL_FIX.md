# 钱包面板无限加载修复

本次复现的是打开用户/钱包面板后的转圈，不是主界面底部余额。原钱包 React 组件 c0d.vi 读取 transactionInfo.wk.includes(...)，本地交易缺少 wk/ wt 时抛异常，后续 Si、Ai 和 Loading.Hide 未执行，面板 isLoading 一直为 true。

修复在 offline-preview/local-transport.js：withLocalWallet 补齐 wk=0_C、wt=C、wid=0、wbn/wfg=null，覆盖启动、旧存档恢复、旋转结果及本地原始交易解码。保留原面板的 Loading.Show → RefreshWallet → GameWallet/Get → Loading.Hide → Cash Wallet 显示流程，没有用 DOM 文本替代钱包界面。

已在原异常页面做因果对照：仅补齐钱包字段，原面板立即完成回调并显示本地余额。重新构建后的实际面板验证结果另存 wallet-panel-validation.json。
