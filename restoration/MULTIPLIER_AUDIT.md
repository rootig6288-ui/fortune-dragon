# 倍数滚动专项核查

2026-12-15，使用 Creator 编译版本、原 HorizontalMultiplierHandler / MultiplierSlotHelper / MultiplierNumberController 和原状态机实际运行。

发现并修复本地响应 `lw` 的语义错误：原 `GUtils.getWinAmountBeforeMultiplier()` 累加 `lw`，它必须是乘倍前的连线奖金。原本地适配器填入乘倍后的 `tw`，使演出在倍数飞入前提前显示最终金额。现改为 `lw = tw / gm`；余额和最终派彩保持一致。

原源码的规则是 2/5/10 单倍数，免费局两个或三个倍数相加（例如 2+5=7，2+5+10=17），不是连续相乘。99 是空白，空白时结算倍数为 1。`ms` 决定是否播放中奖倍数演出；`mi` 虽保留在模型中，但原游戏模块没有消费该字段，不能把它为空视作接线遗漏。

检查范围：普通空白、2/5/10 倍、极速停止、有倍数无奖不飞入、免费局偶数/奇数列切换、空白免费局、倍数数字累加、飞入信息栏、对应到达音效、免费退出重置、直接生成的本地倍率响应和手动快速停止。每个用例等待原状态机回到 Idle，核对原模型余额和本地余额，不能把响应成功当成演出完成。

运行证据：`runtime-multiplier.json`、`runtime-multiplier-extra.json`。断言结果：`multiplier-verification.json`；父目录执行 `npm run verify:multiplier` 复核。原 276 个游戏模块函数体保持原样。

本报告覆盖上述功能路径，不宣称所有随机组合、设备和所有语句分支都已穷举执行。
