# 知意输入法官网

<https://dd1000001000.github.io/zhiyi_ime/> 的源文件：纯静态页面，没有构建步骤，GitHub Pages 直接发布 `main` 分支。
每个项目一个子文件夹，文件夹名就是网址后缀；根目录的 `index.html` 现在只是跳转到 `/zhiyi_ime/`；`zhiyi/` 只把 2026-12-18 前的旧链接转过去。

- `zhiyi_ime/index.html`：页面和中文文案
- `zhiyi_ime/js/site.js`：英文文案、语言切换、一次翻一屏、首页打字演示
- `zhiyi_ime/js/theme.js`：深色/浅色切换（默认跟随系统，点过按钮后记住）；深色样式在 site.css 末尾
- `zhiyi_ime/css/site.css`：样式（毛玻璃配色取自输入法 1.8 的设置窗口和候选框）

本地预览：

```
python -m http.server 8765 --bind 127.0.0.1
```

然后打开 http://127.0.0.1:8765/zhiyi_ime/ 。加 `?lang=en` 或 `?lang=zh` 可以指定语言。

## 使用教程

`zhiyi_ime/guide/`（中文）和 `guide/en/`（英文）是生成的，不要手改。稿子和截图在主仓库本地的 `dev/tutorial/`，改完后跑
`python dev\tutorial\tools\build_site.py`（需要 markdown-it-py 和 Pillow）。样式在 `css/guide.css`，搜索和语言切换在 `js/guide.js`。
文章顶部的“按 Windows 版 1.9.6 编写”提示由脚本里的 `UNRELEASED` 控制，1.9.6 发布后改为 `None` 再生成一次。

## 发新版本时

下载按钮直接指向安装包，文件名带版本号。发版后把 `zhiyi_ime/index.html` 和 `zhiyi_ime/js/site.js` 里的旧版本号（例如 `1.8.3`）
全部换成新的，并核对安装包大小（“约 122 MB”这类文字）：

- Windows：`https://github.com/dd1000001000/zhiyi_ime/releases/download/v<版本>/zhiyi-v<版本>-setup.exe`
- macOS：`https://github.com/dd1000001000/zhiyi_ime_mac/releases/download/mac-v<版本>/ZhiyiIME-v<版本>.pkg`
- 魔搭镜像：`https://www.modelscope.cn/models/dd1000001000/zhiyi_packages/resolve/master/installers/{windows,mac}/<同名文件>`

首页打字演示和“懂上文”一屏里的候选，都是对应版本自带模型的真实输出。打字演示用
`laya_smoke --keys <配置> <拼音>`（和输入法一样按键排第一页；配置要打开 `laya.rank`/`compose` 并给对模型目录，
`LAYA_SMOKE_CONTEXT` 给上文），“懂上文”用 `laya_smoke --text <上文> quanli`。换模型或改了候选排法（如 1.9.1 的 #89）后要重新跑一遍再更新。
“高级模型”一屏的三句结果用 `mixed_smoke <词库目录> <沙箱用户目录> cpu rows <输入> <输出>` 跑出（模型放在沙箱的 `local\uni\`）。

## 皮肤

“皮肤”一屏的 zip 是本仓库 Release `skins` 的附件
（`https://github.com/dd1000001000/dd1000001000.github.io/releases/download/skins/<文件名>.zip`），
新皮肤也加到这个 Release。预览图 `zhiyi_ime/img/skins/*.png` 是 `zhiyi-skin preview` 渲染的真实候选框。
两款里程碑和圣诞皮肤按 CC BY 4.0 发布。
皮肤画廊页 `zhiyi_ime/skins/` 放全部皮肤（主页只展示前三套）；其中 AI 娘的 14 套按 CC BY-NC-SA 4.0 发布（非官方同人，署名在包内）；生成脚本在主仓库本地的
`dev/ai_skins/`（`make_ai_skins.py` 出皮肤，`site_assets.py` 出本站的预览图和头像 `img/skins/ai/`）。

## 许可

页面文字和代码按 GPL-3.0 发布，与输入法相同。图标是知意输入法的图标。
