# Creator 内置预览

已取代此前 7470 跳转方案。当前工程 E:\Project\fortune-dragon 的 preview-templates/index.html 直接由 Creator 服务返回完整启动页面，地址保持 /?l=en。

packages/restoration-tools/main.js 改用 tools/creator-preview.cjs，不再启动独立 HTTP 服务。扩展生成源码预览脚本并监听源码修改；资源从 Creator 的 /project/build/web-desktop 路径读取，兼容 web-mobile。isolated build 同步 script-map，保留构建回调。

边界：使用 Creator 自带 HTTP 预览服务，但仍使用恢复源码依赖的原宿主和引擎启动流程，并非标准裸场景启动；资源暂时依赖已有本地构建。

实测 http://127.0.0.1:7450/?l=en 进入、一次本地旋转、返回 Idle；无脚本错误、游戏资源缺失或跨源请求。test:build-hook、test:startup 通过。记录 creator-builtin-preview.json。未重新执行完整引擎编译。
