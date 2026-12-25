# 晴窗鲸语 · 大肥鱼

窗外是海，碗里有饭。为 **DeepSeek Harness** 制作的非官方动态主题，当前版本 **v1.6.0**。

[下载主题 ZIP](https://github.com/suzuran3191027868-bot/dsh-whale-window/archive/refs/heads/main.zip) · [安装方法](#安装) · [美术署名与许可](whale-window/NOTICE.md)

![晴昼窗景，鲸鱼娘捧着饭碗，右上方显示鲸尾气泡环](whale-window/preview/thinking.webp)

## 安装

适用环境为 Windows 版 DSH NEXT 2.0.29 和 DeepSeek Harness 0.3.0-rc.3。其他版本的界面结构可能不同。

1. 下载并解压 ZIP。想先看看动效，可以双击解压目录中的 [`docs/preview.html`](docs/preview.html)，在浏览器里切换窗景、试眨眼和思考图标。
2. 将解压后的 `whale-window` 文件夹放到固定位置。选中的文件夹里应能直接看到 `package.json` 和 `skin.json`。
3. 在 DSH NEXT 的 DSH 终端中运行下方命令，把引号内的示例路径换成该文件夹的实际路径。

   ```powershell
   dsh plugin --profile desktop add "D:\Themes\whale-window" --offline --ignore-scripts
   ```

4. 在插件管理中停用其他同时生效的主题，保存工作，从系统托盘退出 DSH NEXT，再重新打开。

本地安装会链接到插件文件夹，请保留该目录。要恢复默认外观，在插件管理中停用「晴窗鲸语」并重启应用即可。

## 四时窗景

![晨曦、晴昼、黄昏和星夜四幅海景](docs/scenes.png)

| 晨曦 | 晴昼 | 黄昏 | 星夜 |
| --- | --- | --- | --- |
| 06:00 | 09:00 | 17:00 | 20:00 |

默认按本地时间切换。点输入框右上沿的**小鲸鱼娘**打开设置，可以调整四个时段的起点，固定喜欢的窗景，或跟随应用的浅色和深色外观。隐藏头像后，点同一位置的小星星即可打开设置。

- **人物动效**　鲸鱼娘会自然眨眼，肩膀和饭碗随呼吸起伏，发梢轻轻摆动。三种动作都可以单独关闭。
- **思考提示**　当前会话思考、调用工具或生成回复时，气泡和星星绕着鲸尾旋转，完成或停止后消失。可选仅在背景、仅在头像、两处同时显示或全部关闭。
- **玻璃材质**　可选磨砂、清透或原样。首页和聊天页可分别调节背景浓度。透出的内容是应用内的海景，桌面和其他窗口仍被遮住。
- **本地运行**　主题内置插画，设置保存在本地。思考提示只使用会话运行状态，不读取消息正文。系统开启减少动态效果时，人物和思考图标保持静止。

| 时间设置 | 深色聊天 |
| --- | --- |
| ![调整四个时段的开始时间](whale-window/preview/schedule.webp) | ![深色聊天中的思考提示](whale-window/preview/thinking-dark.webp) |

## 修改与构建

`whale-window/` 是可直接安装的插件，包含插画和已构建的客户端。修改 `source/src/` 下的模板或样式、`source/motion/` 下的动画脚本或 `whale-window/art/` 下的插画后，在仓库根目录运行以下命令。构建只需 Node.js，无需安装 npm 依赖。

```sh
node source/build.cjs
node --check whale-window/lib/client.js
```

构建会覆盖 `whale-window/lib/client.js`。离线预览和截图是随版本提供的独立文件，不会随构建自动更新。

## 署名与许可

鲸鱼娘原角色来自上善无形，DeepSeek 二次设计来自 ZipZipPipe。主题还参考了 [深海女仆工坊](https://github.com/Small-tailqwq/dsh-deep-whale/tree/main/maid-atelier) 和 [晴空之室](https://github.com/sunmy0619/codex-sunroom-theme)。

本项目的插画及含图预览沿用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)，限非商业使用。完整署名、改动说明和代码使用条款见 [NOTICE.md](whale-window/NOTICE.md)。
