# 构建体积优化

2026-12-15。打包脚本不再修改 offline-preview 镜像归档；仅在 build 输出内暂存并写入本次资源 bundle，避免把旧调试、发布及不同 MD5 版本合并。原网页宿主仅保留一份运行资源，移除 Creator 重复 resources 副本及 authoring-scripts、probe、测试矩阵等诊断文件。源工程和预览归档保持完整。

web-desktop：275.19 MiB → 94.92 MiB，减少约 65.5%。
web-mobile：253.99 MiB → 113.37 MiB，减少约 55.4%。
两者均为 3956 文件。体积差异包括现有发布与调试构建的资源格式和引擎差异，没有进行有损压缩。

兼容无哈希和 MD5 输出、资源 UUID/类型索引；补齐原宿主固定资源脚本别名。重复执行从已打包的单份 bundle 读取，逐文件 SHA-256 检查结果一致，详见 packaging-optimization.json。Creator 下次构建会重建原始 assets/resources，再由包装脚本统一输出；不要手动从预览归档复制旧资源回来。

实际验证 web-desktop：点击 GET STARTED，初始获奖额为 0；普通局转动、免费入场、免费中奖及退出后恢复 Normal/Idle。余额与本地钱包均为 100028.8，游戏资源无 404、运行错误为空，见 runtime-optimized-build.json。web-mobile 完成包装与逐文件稳定性检查，本轮未单独运行其页面。

Creator 构建回调每次重新读取包装脚本；已运行中的扩展仍需重启一次 Creator 来加载回调更新。
