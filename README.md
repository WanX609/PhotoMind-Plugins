# PhotoMind Plugins

[下载人机协作插件](https://github.com/WanX609/PhotoMind-Plugins/releases/latest) · [开发接口](plugins/API.md) · [PhotoMind 主程序](https://github.com/WanX609/PhotoMind)

下载 `photomind.collaboration.pmpack`，在 PhotoMind 中按 Ctrl+Shift+X，从本地安装并启用。人机协作允许你在 Agent 交接后接手画布。仅观看绘画无需安装。

## 开发插件

从 [笔触计数示例](plugins/live-count) 开始。在仓库根目录运行

```sh
python scripts/pack_plugin.py plugins/live-count example.live-count.pmpack
python scripts/pack_plugin.py plugins/live-count example.live-count.pmpack --check
```

[安装和更新](plugins/README.md) · [清单规范](plugins/manifest.schema.json) · [接口声明](plugins/api.d.ts)

本仓库采用 [MIT](LICENSE)。官方签名仅用于官方发行包，修改版请使用自己的插件标识。主程序另按 AGPLv3 发布。
