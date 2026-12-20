# PhotoMind Collaboration · 人机协作

[下载已签名插件](https://github.com/WanX609/PhotoMind-Collaboration/releases/latest) · [PhotoMind 主程序](https://github.com/WanX609/PhotoMind) · [开发接口](https://github.com/WanX609/PhotoMind/blob/main/plugins/API.md)

在 PhotoMind 的「实时绘画」中查看当前图层，等 Agent 停笔并同步后接手原稿。想试另一种画法，可以先从上一次保存创建独立副本。

在 PhotoMind 打开「插件」，选「人机协作」并安装、启用。离线安装时选择下载的 `photomind.collaboration.pmpack`。插件编号保持不变，已有安装和更新记录会继续生效。仅观看、编辑本地工程或无头绘画无需安装。

- 有写入任务或未播放完的笔触时，原稿保持只读。
- 支持交回请求的会话可以停止绘画。宿主收到停止确认且画面已同步，才允许接手原稿。
- 插件只在实时画布打开时加载，停用后回到基础观看界面。

## 开发

[源码](plugins/collaboration)使用 [MIT](LICENSE)。在仓库根目录验证源码和发布包一致性，签名由 PhotoMind 校验。

```sh
python scripts/pack_plugin.py plugins/collaboration plugins/photomind.collaboration.pmpack --check
node --test tests/worker.test.cjs
```

本仓库独立发布人机协作插件。[快捷键插件](https://github.com/WanX609/PhotoMind-Shortcuts)和[社区示例](https://github.com/WanX609/PhotoMind/tree/main/plugins)独立维护。修改后自行发布请使用自己的插件编号，并移除仅向官方开放的停止和工程操作权限。
