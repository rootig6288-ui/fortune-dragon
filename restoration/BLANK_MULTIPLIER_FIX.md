# 龙珠空倍率两侧显示修复

实际修改：assets/scripts/game/HorizontalMultiplierHandler.js。

原 Yc([99]) 格式化只生成 8 个显示格，而倍率滚动器按 9 格工作；球心空白旁出现连续空格，一侧倍率无法进入球体。现为空结果生成 9 格交替带 [99,51,99,51,99,51,99,51,99]，中心保持 NONE，左右各显示原有 X2 填充图案。同时修正 postSetMustEmptySlot 与 preSetMustEmptySlot，空结果使用偶数空位相位，避免旋转、减速和快速停靠错位。

两侧图案是显示填充，原 transactionModel.multiplierTrain 仍为 [99]，不会算作 X2+X2，也不改变服务器结果、奖金和余额。

验证：
- npm run test:multiplier-strip：实际模块工厂回归，核对 9 格带、空位两侧、正负滚动索引和相位切换；普通 2/5/10 倍、两倍数组和三倍数组的落点与原归档一致。
- 浏览器原 Cocos 状态机实际跑通 blank-normal、multiplier-two、blank-after-two、multiplier-five-fast-stop、blank-fast-stop、blank-turbo，均回到 Idle，错误为空。截图 local/blank-multiplier-fixed.png。
- 编辑器 52 项检查通过；服务器接入状态与桥接回归通过。
- Creator 2.4.14 重新编译并部署到 7466，3939 文件逐一核对一致，83.13 MiB。

证据：multiplier-blank-strip-tests.json、multiplier-blank-browser-validation.json、multiplier-blank-rolling-validation.json。
