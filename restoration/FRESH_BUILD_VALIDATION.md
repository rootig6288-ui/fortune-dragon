# 完整 Creator 重建验收

仅以 E:/Project/fortune-dragon 为源工程；旧 fortune_dragon/CocosProject 不参与。

## 构建回调修复

扩展 restoration-tools 1.1.0 在加载时移除旧的同名包装监听器。构建后的包装不再在 Editor 内 require 模块，而是启动独立 Node 进程读取当前 tools/package-offline.cjs；成功后检查布局和包装版本。打包报告保留进程 PID、版本、脚本 SHA-256。

tools/test-build-hook.cjs 注入会抛错的旧监听器和 require 缓存包装函数，验证旧回调被移除、缓存被绕过。tools/test-local-startup.cjs 检查默认英文、规范根地址、内部参数、fetch/XHR 本地映射及渲染/展示握手。

## 可重复的完整构建

运行 node tools/build-local.cjs web-desktop。命令从当前源工程同步隔离构建副本，避免已打开项目的占用和 Editor 模块缓存；实际运行 Creator 2.4.14 导入、编译、MD5 发布构建、独立进程包装。仅成功时更新 build/web-desktop。完整日志在 creator-full-rebuild.log，退出与包装记录在 latest-full-build.json。

## 本轮另外补齐的本地宿主兼容

实际画面检查发现遗留保护渲染入口未提交绘制，已使用 Creator 2.4.14 标准 render 入口调用原渲染流，并等待游戏状态机初始化完成后安装，避免加载阶段动作管理器生命周期冲突。原演示脚本负责的展示事件握手改为本地确定性处理，不再依赖 URL 哈希或 WebCrypto；普通 Game.Error 事件继续传递，JS 异常和资源错误独立检测。

游戏模块函数体和原渲染流保持，未采用不兼容的整引擎替换。

## 证据

最终编译/构建/发布目录的逐文件一致性与体积见 fresh-build-integrity.json；实际运行记录见 runtime-final-full-build.json。无参数入口必须规范为 /?l=en，默认英文，初始奖金 0，绘制调用大于 0。普通转动和免费退出均验证回到 Normal/Idle，检查钱包守恒、远程请求与游戏资源缺失。

当前打开的旧 Editor 实例尚未在窗口内重载扩展：Computer Use 返回未获准控制 CocosCreator。源代码已修复，独立 Creator 进程的完整构建及网页验收已通过；不据此声称既有窗口内存中的旧监听器已被刷新。使用 node tools/build-local.cjs web-desktop 可避开该窗口缓存。
