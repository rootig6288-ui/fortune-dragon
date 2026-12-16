# 分支连接与实际运行验收

本轮全面复查补充见 [FULL_SOURCE_AUDIT.md](FULL_SOURCE_AUDIT.md)：修复免费累计金额、历史回合归组、真实 History Replay All 协议入口，新增 24 个实际渲染场景及弹层/生命周期证据。早期事件触发回放并未覆盖原历史 HTTP 入口，该缺口已修复并从原界面完整复测。本文“无剩余未接入口”仅限声明的功能路径，不代表所有动态语句达到 100% 运行覆盖。

更新：2026-12-15。此报告取代早期未接通清单。下列功能已经触发原始游戏/共享框架流程，并检查最终画面状态、模型和余额；不是只添加本地数据入口。当前检查范围内没有剩余未接入口。

## 结构与构建

- 276/276 个游戏模块原始函数体保留，598 条 require 依赖全部存在，无动态 require 缺口：`branch-audit.json`。
- 2846 个工程资产、5530 个对象引用、54 种自定义组件检查通过；31 个 UUID 冲突已映射，实际 .meta 与索引一致：`integrity.json`、`asset-uuid-audit.json`。
- Creator 构建的 2846 项资源类型全部与恢复索引一致，包含 Spine/SpriteFrame/Material；ParticleAsset 的原生 plist 已补回：`build-type-audit.json`。
- 实际 Creator 编译脚本 + 构建资源通过原引擎、原网页宿主启动：`runtime-final-matrix.json` 中 creatorCompiled=true；独立构建地址 7458 的启动、旋转与刷新续局见 `runtime-build-resume.json`。
- 编辑器标准浏览器预览地址 7456 已实际进入项目预览模板，转到扩展管理的 7460，加载当前 276 个可编辑源码模块并完成旋转：`runtime-editor-preview.json`。宿主由模板先初始化，不再走缺少 context 的裸场景启动。

## 实际运行矩阵

| 路径 | 验证结果 | 证据 |
|---|---|---|
| 空存储冷启动 | 旋转回调正常，原模型与本地钱包均为 100000；本地资源绕过发布缓存 | runtime-cold-start.json |
| 捕获响应事务号重复 | 原捕获 sid=0 正常化为本地 sid=2；原状态机完成结算，模型与钱包守恒 | runtime-final-smoke.json |
| 普通无奖、中奖、tease | 原 Request→Result→Prize→Idle 完成 | runtime-final-matrix.json |
| 小奖、中等奖、Big、Mega、Super Mega | 各档结束、升级和返回待机 | runtime-final-matrix.json、runtime-extended.json |
| 跳过大奖计数 | 计数中原按钮点击后结束演出并返回 Idle | runtime-prize-skip.json |
| 有效符号 0、2、3、4、5、6、7 | 逐符号中奖演出完成，无 Spine/资源错误 | runtime-symbol-lines.json |
| 五条中奖线、同时五线中奖 | 原线条/符号表现与结算完成 | runtime-symbol-lines.json |
| 倍率 | 原横向倍率滚动、收集和奖金逻辑执行 | runtime-final-matrix.json |
| 普通→免费→免费→普通 | 完整 8 次免费旋转，费用 0，次数递减，累计奖金和结尾转场完成 | runtime-final-matrix.json |
| 免费列的两种布局 | `[2,5]` 与 `[2,5,10]` 原列数据交替，原 Handler 展开显示 | runtime-final-matrix.json |
| 免费中途刷新续局 | 剩余 5 次恢复后继续至 0，无二次入场扣费，回到 Normal/Idle | runtime-build-resume.json |
| Sure Win 开/关与请求 sw | 原开关点击、5 倍扣费、连续两个保证中奖响应、关闭状态 | runtime-sure-win-ui.json |
| 自动旋转开始/推进/停止 | 原菜单 Start，次数递减，手动停止 | runtime-controls.json |
| 极速 | 原开关及完成一次实际旋转 | runtime-controls.json |
| 下注最小/最大、确认、上下边界 | 原下注菜单与模型边界一致 | runtime-bet-sound.json |
| 音效开/关 | 原设置状态双向切换 | runtime-bet-sound.json |
| 规则、赔率表、更多菜单 | 原静态内容与插件界面载入 | ui-first-pass.json、history-row-runtime.json |
| 历史列表与详情 | 原交易行展开，下注/奖金/余额和局内图形显示 | runtime-history-detail.json、history-row-runtime.json |
| 历史自定义日期确认与空结果 | 选择前一日，原界面显示 0 条，真实 dtf/dtt 已传入本地筛选 | runtime-history-date.json |
| 历史分页、最后一页终止 | 40 条本地夹具，bn=1/2/3，15+15+10 全部载入，hasLoadMore=false | runtime-history-pagination.json |
| 回放进入/完成/退出 | 原 GameReplay 事件与状态执行，余额和 Spin 计数不变 | runtime-replay.json |
| 回放暂停/恢复/倍速 | 原 cc.game.pause/resume 与 timeScale 2/1 实际调用 | runtime-replay-controls.json |
| 超时与自动重试 | 原 N1001 错误协议，一次成功结果只扣款一次 | runtime-error-retry.json |
| 余额不足最终弹窗及 Retry | 零余额 6 次原重试后 Transaction Failed/S3200；恢复余额点原 Retry，成功回到 Idle | runtime-fresh-retry.json |
| 钱包查询 | 原 GApiClient.getWalletBalance 返回当前本地余额 | runtime-wallet.json |
| 中文 SD / 阿拉伯文 HD | 中文实际倍率旋转；阿拉伯文 RTL 实际中奖旋转 | runtime-zh-sd.json、runtime-ar-hd.json |
| 本地费用与余额守恒 | 13 组断言含合法符号赔率、8 次免费、错误前置拒绝、raw 轨迹、历史持久化 | local-protocol-tests.json |

主矩阵 7 用例、奖级补充 3 用例、符号/线型 8 用例全部等待原状态机完成；各份最终运行记录未记录意外错误。预期错误注入另列 expectedErrors，不与脚本异常混淆。旧的局部实验文件不是最终通过依据。

## 本地边界

Spin、钱包、历史/日期/分页、续局均在浏览器内生成或读取本地数据；静态 HTTP 服务没有游戏业务 API。GameInfo 初始结构使用原捕获协议，恢复通过原 DataSource.overwriteGameInfo 同步缓存与模型。回放请求交回原框架 replay 服务，避免被误当成新投注。

未知 API 返回显式 9000 错误；外部 fetch/XHR/资源请求及 window.open 验证跳转被拦截，不能拿本地记录去官方站验证。没有恢复或宣称恢复服务端概率算法。

## 覆盖口径

这是可复查的功能路径验收，不是逐语句 100% 覆盖报告。静态 7613 个语法分支点包含 1366 个直接字面量比较和发布混淆死分支；未把不可达代码、46 个语言×所有设备/浏览器组合算作已经全部实际执行。英文/中文/阿拉伯文和 HD/SD、LTR/RTL 已实际验证；全部语言资源均在清单中。

原共享框架仍保留发布混淆形式；游戏源码恢复没有删除其逻辑。原始 5 个 404 Atlas 的内嵌文本补齐来源仍有记录，不冒充成功下载原 URL。

## 重跑

父目录执行 `npm run verify`、`npm run verify:types`、`npm run verify:source`、`npm run test:local`。最终证据一致性检查为 `npm run verify:runtime`。完整启动步骤见工程 README；本地场景触发方式见 LOCAL_SCENARIOS_PROGRESS.md。

## 连线与音效专项复核（2026-12-15）

倍数另行专项检查发现本地 `lw` 应填写乘倍前奖金，已修复；原滚动、停靠、倍数累加与信息栏飞入逻辑保持原源码。专项报告与运行证据见 MULTIPLIER_AUDIT.md。

另修复免费入场缺少 `it` 导致原入场/免费音乐未触发，以及原音乐淡出回调读取新实例 ID 导致退出循环未释放。完整 8 次免费局及免费中奖另行重跑，证据区分修复前基线与修复后结果，详见 LINE_AUDIO_AUDIT.md。

发现并修正了本地数据的第 1/2 条线映射：原图形为 1 中排、2 上排、3 下排、4 左上至右下、5 左下至右上。此前 runtime-symbol-lines.json 只证明演出可执行，没有检查图形与中奖格的几何对应；此结论由本次专项证据取代。默认中奖数据和测试夹具已对齐原线型，原 Cocos 控制器未改写。专项运行结论及音频信号证据见 LINE_AUDIO_AUDIT.md。
