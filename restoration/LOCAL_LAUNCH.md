# 本地根地址启动

入口使用 `http://192.168.1.4:7466/?l=en`；中文使用 `?l=zh`。根目录 index.html 直接运行游戏，不再跳转到带有运营参数的长地址；无参数根地址会自动规范为 /?l=en，固定默认英文，不再跟随浏览器语言。

游戏 ID、离线身份、货币及原宿主所需开关放在 local-transport.js 的内部启动配置中。API 基址为当前 location.origin。内部 API/资源占位标识统一由适配器解析为同源文件或浏览器本地数据，不会请求占位域名。镜像目录中的原域名文字只用于资源路径标识，不表示远程连接。

原宿主启动查询与框架 URLSearchParams 模型均读取内部配置；不需要 URL 上的 ot、ops、gi、n、ao、or、ct 等参数。局域网 HTTP 启动已适配原宿主检查，并停用依赖演示站 URL 的哈希定时器。启动脚本和运行资源有内容版本，避免新入口混用旧 HTTP 缓存。

2026-12-15 实测用户 Nginx 7466 站点：英文根地址点击开始，初始奖金 0，普通转动完成且余额与本地钱包一致；中文和无参数根地址加载开始界面。三项均无远程 HTTP 请求、无游戏资源 404、无运行错误，证据见 runtime-clean-launch.json。Nginx 的独立发布目录已同步；以后重新发布仍应同步完整 build/web-desktop，不能只复制入口 HTML。


## Cocos 工程与构建约束

默认语言和地址规范在 offline-preview/local-transport.js 中，编辑器预览模板同样默认 en。Creator 扩展 packages/restoration-tools/main.js 在 web-desktop/web-mobile 的 build-finished 事件中读取 tools/package-offline.cjs，自动复制工程内的启动模板、本地适配器，并为编译脚本/资源配置生成缓存版本。修改已落在工程源文件，不依赖手工改发布目录。

可在项目根目录运行 node tools/test-local-startup.cjs 和 node tools/test-build-hook.cjs。前者检查默认英文、语言参数、丢弃运营 URL 参数、内部配置及 fetch/XHR 本地映射；后者加载真实扩展并调用其已注册 build-finished 回调，验证桌面和移动的实际打包产物。

完整重编译已于本轮完成：从当前 fortune-dragon 工程同步隔离副本，执行 Creator 2.4.14 资源导入、脚本编译、MD5 发布构建和独立进程包装，退出码 0。latest-full-build.json 与 creator-full-rebuild.log 保留证据。原先立即退出与同路径工程已经打开有关；隔离副本避免项目占用，并不引用旧 fortune_dragon 工程。


完整重建命令：`node tools/build-local.cjs web-desktop`（移动版参数为 `web-mobile`）。构建期间保留编辑器中未保存内容，以磁盘源文件为准；命令将最新源文件同步到隔离目录，并在编译成功、包装版本正确后替换正式 build 下对应平台产物。

扩展 1.1.0 的包装逻辑在独立 Node 子进程执行，扩展加载时移除旧的重复构建监听器。回归测试专门注入旧回调和被污染的 require 缓存，验证旧回调移除、包装不受缓存影响。包装报告包含版本、进程 PID 和脚本 SHA-256。
