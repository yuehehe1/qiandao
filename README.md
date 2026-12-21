# 食堂考勤监理与对账台账 (PWA 离线桌面版)

专为食堂日常休假巡查、不可篡改链式流水、大厨上报数稽核与老板汇报打造的纯静态 Web 应用。支持 **GitHub Pages 一键托管**、**Mac / Windows / iPhone 桌面图标安装**、**完全断网离线使用**，以及 **GitHub 云端数据快速双向同步**。

---

## 文件清单

| 文件 / 目录 | 说明 |
| :--- | :--- |
| `index.html` | 主程序（单文件内置全部界面、样式、SVG 图表、链式账本与 GitHub 同步引擎，零外部依赖） |
| `manifest.json` | 桌面应用配置文件（名称、图标、全屏独立窗口参数） |
| `sw.js` | 离线缓存引擎（Service Worker），确保无网环境秒开使用 |
| `.nojekyll` | 告诉 GitHub Pages 直接输出静态文件，避免部署异常 |
| `icons/` | 全套高清桌面图标（含 iOS `apple-touch-icon.png`、192/512px PNG、SVG 矢量图标） |
| `data/.gitkeep` | 云端数据同步目录占位文件（同步后会自动生成 `data/ledger-sync.json`） |

---

## 第一步：上传至 GitHub 并开启网页访问（全程无需命令行）

1. 登录 [GitHub](https://github.com)，点击右上角 **+** → **New repository**（新建仓库）。
2. 填写仓库名称（例如 `canteen-ledger`），权限建议选择 **Private** 或 **Public**（免费账号使用 GitHub Pages 需选 Public；若要存敏感同步数据，建议另建一个 **Private 私有仓库** 专门用于同步数据，详见第三步）。
3. 进入新建好的仓库，点击 **uploading an existing file**，将本压缩包解压后的**所有文件和文件夹**（包含 `index.html`、`manifest.json`、`sw.js`、`.nojekyll`、`icons`、`data`）直接拖入网页并点击 **Commit changes**。
4. 点击仓库顶部的 **Settings** → 左侧 **Pages** → 在 **Branch** 下选择 `main` 分支和 `/ (root)` 目录 → 点击 **Save**。
5. 等待 1 分钟刷新页面，顶部会出现你的专属访问网址：`https://你的用户名.github.io/仓库名/`。

---

## 第二步：安装为桌面 / 手机独立应用程序

### iPhone / iPad (Safari)
1. 用 **Safari** 浏览器打开你的 GitHub Pages 网址。
2. 点击底部中间的 **分享按钮** → 下滑选择 **「添加到主屏幕」**。
3. 确认图标与名称「考勤台账」，点击 **添加**，即可像原生 App 一样独立全屏运行，断网也能照常巡查记账。

### Mac (Safari 或 Chrome / Edge)
- **Safari（macOS Sonoma 及以上）**：打开网址 → 顶部菜单栏点击 **文件** → **添加到程序坞 (Add to Dock)**，即可生成带独立图标的 Mac 桌面应用。
- **Chrome / Edge**：打开网址 → 地址栏右侧点击 **安装图标** → 安装为独立桌面应用。

---

## 第三步：开启「GitHub 快速同步」（Mac 与手机数据互通）

> **隐私建议**：如果你的网页托管仓库是公开（Public）的，强烈建议在 GitHub 额外新建一个 **Private（私有）仓库**（例如 `canteen-data-private`），把数据同步指向这个私有仓库。这样网页公开可访问，但所有员工考勤与对账流水**只有你自己能看到**。

1. 在 GitHub 右上角点击头像 → **Settings** → 最底部 **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**。
2. 填写名称（如 `canteen-sync`），选择过期时间（可设 1 年或自定义），在 **Repository access** 中勾选你的数据仓库。
3. 展开 **Permissions → Repository permissions → Contents**，将权限设为 **Read and write**，点击生成并复制以 `github_pat_` 开头的密钥。
4. 打开本程序，进入左侧 **「人员与同步」** → **GitHub 云端快速同步中心**：
   - 填入你的 **GitHub 用户名**、**数据仓库名**、分支（默认 `main`）和刚才生成的 **Token**。
   - 点击 **「测试连接」** 确认畅通后，即可随时一键 **推送云端** 或 **快速拉取**，也可开启「落账后自动同步」。
5. **换设备免手输**：在电脑端配置好后，点击 **「复制设备配对口令」**，发给自己，在手机端点击 **「粘贴口令一键配置」** 即可 3 秒完成同步对接。

---

## 程序更新方法

当你在 GitHub 上更新了 `index.html` 代码后，打开已安装的桌面 / 手机应用，进入 **「人员与同步」** → 点击 **「检查程序新版本」**，即可立即刷新离线缓存并加载最新代码。
