# Creator 编辑器兼容修正

2026-12-16，工程 E:/Project/fortune-dragon。当前覆盖整个脚本目录，累计修正 44 个游戏脚本及宿主加载边界；包含历次截图中的全部已定位问题。

十个 destroy 覆写原本已调用父类；Creator 2.4.14 的开发态检测正则只识别 destroy.call(...) 等形式，不识别原方括号 destroy/call 写法。修正为 Base.prototype.destroy.call(this)，不新增调用、不改变顺序。对比 source/modules 原始归档的销毁函数 AST，归一化属性访问后完全一致，并通过引擎 preprocess-class.js 的真实开发态检测函数。

首批 LabelLocalized、LabelTheme、NumberCurvedController 的 8 个 tooltip 从布尔 false 改为字符串；随后新增 95 处，全目录累计 103 处。SettingMenuController 改为自动使用项目脚本类名的 ccclass 装饰器，保留 _RF、脚本 UUID 与导出接口。source/modules 原始归档未更改。offline-preview/authoring-scripts 已同步。

cloud-function unloaded 是 Creator 内置 cloud-function 插件卸载日志，不属于项目错误；未修改或禁用内置插件。

验证：npm run test:editor，23 项通过，真实引擎校验错误为 0；Creator 2.4.14 完整编译、包装成功，退出码 0。详见 editor-warning-validation.json 和 creator-full-rebuild.log。测试解析器随 tools/vendor 保存许可证，不依赖旧工程或网络；需系统 Node 24。

这些是工程源脚本兼容调整，后续构建自动带入。当前编辑器控制台中的历史日志需要清空后重新观察，旧窗口可能需要刷新脚本或重新打开工程。


## 2026-12-16 截图补充修复

截图新增的 AnimParticleSystem 报错来自另一批尚未检查的 tooltip 元数据；本轮按全部 276 个脚本扫描并修正，不再只按已报告组件逐个匹配。新增 6 个组件、95 处：AnimParticleSystem 45、ButtonTheme 3、InfoboardMessageController 16、NormalSlotHandler 1、NumberDisplayController 27、NumberDisplayInterface 3。累计 103 处 tooltip 均为字符串。

OriginalHost.js 的三个全局修改警告通过编辑器专用加载边界处理：加载前保存既有 __importDefault、__classPrivateFieldGet、__classPrivateFieldSet 的属性描述符，加载结束后恢复原描述符。原宿主体未修改，也没有过滤 console 日志；Web 端不恢复，保留其原有行为。保护同样加入工程内 creator-host 模板。

回归共 23 项：20 个组件修正、全目录 tooltip 扫描、两个宿主文件的全局保护。全局保护测试覆盖编辑器原函数和描述符保留、Web 行为不变、宿主体 SHA-256 不变。


## 后续截图：全工程销毁函数、类名及构造扫描

本轮把剩余 24 个文件中的父类销毁调用统一为标准点号写法，未新增或改变父类调用顺序。全工程 38 个 destroy 实现已核对：30 个有可识别父类调用；其余 8 个属于状态机、音频或布局等普通 JS 对象，不强行追加不存在的 Component.destroy。SettingInfoFooterController 采用自动脚本类名注册，实际注册名及脚本 ID 保持。其余显式类名为非 Component 辅助类或协议消息名，不混淆处理。

宿主辅助函数保护改为自动保存已有双下划线编译器函数，排除明确的 __FD_ 运行导出，不再维护三个名称的有限列表。实测覆盖 __asyncDelegator、__asyncValues、__makeTemplateObject、__importStar 和未来名称，不过滤控制台日志。

真实 cc.Class 注册跟踪定位 3617 到 SlotView 的两形参构造函数。改为零形式形参，内部读取 arguments[0]/arguments[1]，保留默认偏移和显式偏移传参。此前调查中的协议模型并非 Cocos 装饰类，已保留其原构造形式。真实开发预览引擎的对照页面只恢复旧 SlotView 形式即可复现同一条 undefined 构造警告；修复版加载 276 个模块，警告和错误均为 0，现有辅助函数未被覆盖，实际类实例化也通过。

证据：editor-runtime-baseline.json、editor-runtime-diagnostics.json、editor-warning-validation.json。可运行 node tools/diagnose-editor.cjs 后打开其本地地址重做注册诊断；?baseline=1 仅在诊断输出中回放旧构造形式，不修改工程文件。
