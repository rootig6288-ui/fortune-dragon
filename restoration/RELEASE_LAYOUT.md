# 发布目录

发布 build/web-desktop（或单独的 web-mobile）内的全部文件。build 父目录可能同时包含多个平台的完整产物。

构建回调使用第 3 版包装器，根目录仅包含 index.html、fixtures.js、local-transport.js、fixtures/ 和 mirror/。mirror 中是当前原宿主依赖的引擎、共享模块和游戏素材；暂时仍属于恢复源码与原宿主组合运行的 Web 工程。

删除未引用的 Creator 启动文件、重复插件、旧网页入口与 sourcemap；JSON 仅去除字符串外空白，PNG 仅重压缩 IDAT，保持解压后的图像数据与其他 PNG 块。源码及多语言资源保留。

完整发布同步命令：npm run deploy:local -- "D:\\Program Files\\nginx-1.31.8\\html\\fortune-dragon"。同步脚本先校验路径与文件清单，保留源码目录，清理已识别的旧生成文件并逐文件核对。

实际验证：桌面产物 83.07 MiB，移动端产物 83.85 MiB；旧发布目录 136.36 MiB，清除 2857 个旧文件后与桌面产物一致。保留全部语言。
