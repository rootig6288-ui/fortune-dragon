# Fortune Dragon 源码恢复工程

用 **Cocos Creator 2.4.14** 打开本目录。276 个游戏模块基于已发布客户端恢复，保留控制器、模型、状态机、事件和动画逻辑；编辑器兼容调整见 restoration/EDITOR_WARNINGS.md；没有使用 game-replica。它是发布源码恢复工程，不是原作者仓库或原始 TypeScript。

## 打开、构建和运行

1. 打开 `assets/resources/original/scenes/main.fire`。
2. 保持工程扩展 `restoration-tools` 启用。它负责 `.fdasset` 类型导入、原生附件和离线构建包装。
3. 构建平台选 **web-mobile**；构建结束后自动加入原始网页宿主、原引擎及本地数据适配器。产物位于 `build/web-mobile/`。
4. 选择编辑器顶部的 **浏览器预览**。直接使用 Creator 自带预览地址（当前为 `http://127.0.0.1:7450/?l=en`），无端口跳转。扩展监听源码修改并更新预览脚本；资源编辑后重新构建一次。

完整宿主负责先初始化共享框架，再加载 Cocos 场景。预览模板不是替换游戏实现；场景中的原始控制器继续执行。当前验证目标是浏览器 WebGL，未提供原生/小游戏平台的宿主适配。

也可在父目录运行：

跨机器使用恢复工具时先 `npm install`（系统 Node 24）；Creator 打开工程本身不依赖这些 npm 工具。

```powershell
npm run build:creator
npm run verify
npm run verify:types
npm run test:local
npm run preview:creator
```

打开 `http://127.0.0.1:7458/`，点击 GET STARTED。命令行构建默认使用本机 Creator 2.4.14 路径，其他安装位置通过 `COCOS_CREATOR_PATH` 指定。编辑器启动需要它自身的用户缓存写权限。

编辑器扩展直接使用 Creator 自带预览服务，不启动额外监听端口。旧 tools/preview-server.cjs 仅保留为独立诊断工具。

本地适配器绕过原网页壳的发布资源缓存，保留原资源身份和路径，使重建/改脚本后的预览读取当前文件。原 Cache Storage 的测试缓存机制仍保留。

## 工程内容

- `assets/scripts/game/`：276 个可编辑 CommonJS 模块，原始函数体全部保留。
- `assets/resources/original/`：2846 个工程资源，含场景、Prefab、Spine、SpriteFrame、图集、动画、纹理、音效。
- `assets/plugins/OriginalHost.js`、`source/runtime-globals.js`：原共享框架与加载桥接。
- `packages/restoration-tools/`、`tools/`、`preview-templates/`：资产导入、构建包装、编辑器预览。
- `restoration/asset-map.json`、`script-map.json`、`integrity.json`：资源、脚本及引用检查。
- `source/modules/`：转换前的原始模块存档。父目录 `recovered/` 保留下载和逆向证据。

31 个 UUID 冲突已统一映射；5530 个对象引用、54 种自定义组件均已核对。发布模块实际导出 false 的 GTweaksConfig 不再作为场景组件挂载，源码仍保留。通用序列化对象使用 `.fdasset`，以保留 Spine、SpriteFrame、Material 等真实资产类型；不要改回普通原始 `.asset` 导入器。

## 服务器与本地开发数据

当前默认接入服务器，使用 Protobuf 二进制请求。会话启动、配置、余额、投注、免费过程、收取及构建说明见 [SERVER_INTEGRATION.md](restoration/SERVER_INTEGRATION.md)。离线开发须明确将 offline-preview/server-config.js 的 mode 改为 local；以下本地数据说明仅适用于 local 模式。

local 模式的 Spin、钱包、历史、重试和续局数据在浏览器中处理，余额及历史保存在 localStorage。初始余额 100000；默认每三个请求中的第二个中奖。Sure Win 使用原配置的 5 倍费用；免费旋转不扣费。

这是可重复的前端验证数据，不是服务端 RNG/概率算法。规则和赔率表使用原客户端资源。未知 API 显式返回未实现错误，不冒充成功；外部请求及验证跳转被本地适配器拦截，本地记录不能在官方站验证。

控制台测试入口及完整用例见 `restoration/LOCAL_SCENARIOS_PROGRESS.md`。`localSession=名称` 可隔离 QA 会话，`definition=sd` / `definition=hd` 控制原画质参数，`l=en/zh/ar` 控制语言。重置当前会话执行 `__LOCAL_RESTORE__.resetSession()` 后刷新。

## 验收证据

倍数滚动、停靠、累加与奖金显示的专项检查见 [MULTIPLIER_AUDIT.md](restoration/MULTIPLIER_AUDIT.md)。

连线显示与音效的专项修复、实际运行证据见 [LINE_AUDIO_AUDIT.md](restoration/LINE_AUDIO_AUDIT.md)。复核命令：`npm run verify:line-audio`（在项目父目录执行）。

实际执行了普通无奖/小奖/中奖、倍率、Sure Win 开关与扣费、完整 8 次免费旋转、免费中途刷新续接、tease、Big/Mega/Super Mega 演出、自动旋转与停止、极速、下注边界、音效、规则/赔率表、历史详情/日期/空结果/三批分页、回放/暂停/倍速/恢复、超时与余额不足重试。测试等待原状态机回到 Idle，核对余额，不以收到本地响应作为通过。

完整用例与 JSON 证据索引见 `restoration/BRANCH_AUDIT.md`。英文/中文/阿拉伯文、LTR/RTL、HD/SD 已实际运行；46 种语言资源已收齐，但没有把每种语言、每种设备组合说成全部实测。静态枚举的 7613 个语法分支含混淆死分支，不能把功能矩阵通过等同于逐语句 100% 覆盖。

原始资源清单 1846 项中 1841 项为下载校验文件，5 个源站 404 Atlas 使用对应 Spine 内嵌的原始 atlas 文本补齐。该来源区别保留在父目录 `recovered/complete/RESOURCE_AUDIT.md`。
# 全面逻辑复查

最新源码检查、已修复遗漏和实际本地分支运行证据见 [FULL_SOURCE_AUDIT.md](restoration/FULL_SOURCE_AUDIT.md)。`npm run verify:full` 与 `npm run verify:runtime` 可复核新增场景与汇总证据；覆盖范围不等同于所有源码语句的 100% 覆盖率。


本地访问入口已简化为 `/?l=en`，无需运营商和远程地址参数；详见 [本地启动说明](restoration/LOCAL_LAUNCH.md)。


完整发布构建：`node tools/build-local.cjs web-desktop`。命令只从当前 fortune-dragon 工程同步源文件，使用隔离 Creator 进程编译并独立进程包装，成功后更新 build/web-desktop。旧监听器和缓存包装函数回归已通过；本轮完整构建与运行验收见 restoration/FRESH_BUILD_VALIDATION.md。


Creator 编辑器告警处理与验证：[EDITOR_WARNINGS.md](restoration/EDITOR_WARNINGS.md)，可运行 `npm run test:editor` 复核。
