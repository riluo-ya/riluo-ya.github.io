# 日落-ya 的个人主页 · 完整版

基于 [Nuu-maan/portfolio-template](https://github.com/Nuu-maan/portfolio-template)（MIT）改造：
**全站简体中文 · 五屏全留 · 原版高饱和粉配色 · 本地化站酷快乐体 · 内置 GitHub 自动部署**。

这个「完整版」相对上一版做了三件事：

1. **修好了 `zbdz/` 子页**——从仓库根目录搬进 `public/zbdz/`，现在能正常访问
2. **工作流升级**——Node 22 + 新版官方 actions，消除 Actions 里的 Node 20 弃用告警
3. 补齐双域名 / CNAME / 子页的说明

| 路径 | 内容 |
| --- | --- |
| `/` | 五屏个人主页（首屏 / 我常用的 / 关于我 / 我的链接 / 来聊两句） |
| `/zbdz/` | 周边页（独立 HTML + 图片墙，`index.html` / CSS / JS / 数据全在里面） |

---

## 🚀 部署到 GitHub Pages

包里已放好 `.github/workflows/deploy.yml`，GitHub 的机器会帮你装依赖、构建、发布，**本地不用装 Node**。

### 1. 上传

解压 zip，把**里面的内容**（不是外层文件夹）全部覆盖到仓库 `riluo-ya/riluo-ya.github.io` 的 `main` 分支。

命令行：

```bash
git init                      # 已有仓库就跳过
git add .
git commit -m "完整版：修复子页 + 升级工作流"
git branch -M main
git remote add origin https://github.com/riluo-ya/riluo-ya.github.io.git
git push -u origin main
```

或用 GitHub Desktop：Add Local Repository 选文件夹 → Commit → Push。

⚠️ 用网页版拖拽上传时，**别漏掉 `.github/` 和 `public/.nojekyll` 这两个隐藏项**，漏了前者就不会自动部署。建议命令行 / Desktop。

### 2. 打开 Pages

仓库 → **Settings → Pages** → Build and deployment → Source 选 **GitHub Actions**（不是 Deploy from a branch）。

### 3. 等绿灯

Actions 标签页看到「部署到 GitHub Pages」跑完（1～2 分钟，图片多会稍慢），点那条绿色记录上的网址就能打开。

### 4. 验证两个地址

- 主页：`https://你的域名/`
- 周边页：`https://你的域名/zbdz/`（**结尾斜杠带上**）

以后改 `portfolio.config.ts` → commit → push，自动重新上线。

---

## 🌐 两个域名怎么用

GitHub Pages 的 `Custom domain` 是**单值**框，一个仓库只能正式绑一个。

- **主域名**：在 `Settings → Pages → Custom domain` 填你想要的那个，DNS 指到 GitHub Pages（根域用 4 条 A 记录 `185.199.108/109/110/111.153`，子域用 CNAME 指 `riluo-ya.github.io`），校验通过后勾 **Enforce HTTPS**。
- **副域名**：在注册商或 Cloudflare 做 **301 转发**到主域名，规则写成 `副域名/* → https://主域名/$1`。**不要**把副域名直接 CNAME 到 `riluo-ya.github.io`——Host 对不上会 404 或证书报错。

想两个域名都保留各自地址栏，GitHub Pages 做不到，得换 Cloudflare Workers 反代或 Cloudflare Pages / Vercel（这两家原生支持一个项目挂多域名）。

### 关于仓库里的 `CNAME` 文件

包里保留了 `CNAME`（内容 `riluo.cc.cd`），但**我们是 Actions 部署，GitHub 会直接忽略这个文件**，域名只认 Settings 里的设置。它留着无害，也不会覆盖你的设置；如果以后切回「Deploy from a branch」模式，它才会生效——到时候记得把内容改成你真正的主域名。

---

## 📁 为什么 `zbdz` 之前打不开

它原来在**项目根目录**（和 `public/` 平级）。GitHub Actions 部署的是 `npm run build` 生成的 `out/`，而 Next.js 静态导出**只会复制 `public/` 里的东西**，根目录其他文件夹一律无视 → 线上没有 `/zbdz` 这个路径 → 404。

现在搬到 `public/zbdz/`，构建后就是 `out/zbdz/index.html`。页面里的 CSS、JS、`data/products.json` 全是相对路径，图片优先走 jsdelivr CDN、本地图兜底，所以**原样搬过去就能用，一行代码没改**。

**想给仓库瘦身**：`public/zbdz/assets/images/` 有 500 多张 jpg，约 34 MB。图片优先从 CDN 加载（`app.js` 里的 `CDN_BASE`），本地只是兜底。删掉这个 `images/` 文件夹完全不影响正常显示，只保留 `index.html`、`assets/css`、`assets/js`、`data/` 即可。构建和部署会快很多。

---

## ⚙️ 工作流版本与回退

当前用的是已核实存在的新版官方 actions：

| Action | 版本 |
| --- | --- |
| `actions/checkout` | v6 |
| `actions/setup-node` | v6（Node 22） |
| `actions/configure-pages` | v5 |
| `actions/upload-pages-artifact` | v5（带 `include-hidden-files`） |
| `actions/deploy-pages` | v5 |

如果某个新版本在你的仓库报兼容错，把 `.github/workflows/deploy.yml` 里这 5 个版本号全部退回上一版组合即可，其余不用动：

```
actions/checkout@v4
actions/setup-node@v4        （node-version: "20"）
actions/configure-pages@v5
actions/upload-pages-artifact@v4   （删掉 include-hidden-files 那行）
actions/deploy-pages@v4
```

> 截图里另外那条「ubuntu-latest 将迁移到 Ubuntu 26」是 GitHub 平台公告（ℹ️ notice），不是错误，不用处理。
> 之前那两条 ⚠️「Node.js 20 is deprecated」是旧版 actions 自身跑在 Node 20 上导致的，升级后就没了；**它们本来也不影响部署**，Artifacts 一直是正常生成的。

---

## 本地跑 / 其他部署方式

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 产物在 out/
```

已开启 `output: "export"`，`out/` 是纯静态文件，不需要 Node 后端。也可以把 `out/` 推到仓库后选「Deploy from a branch」，或导入 Vercel / Netlify。

## 换头像 / 改文案

首屏圆形头像现在是占位图（`public/avatar-placeholder.svg`）。换图：把图片放进 `public/`，改 `portfolio.config.ts` 的 `identity.avatar` / `avatarAlt`。

全站文案只在 **`portfolio.config.ts`** 一个文件里：名字、身份、四个平台链接、两个邮箱、关于我、最近在玩/在听/在看、跑马灯、章节标题，全在那儿。想换名字全局搜 `日落-ya` 替换即可。

## 字体与配色

中文大字用 **站酷快乐体（ZCOOL KuaiLe，OFL）**，已裁剪成 `public/fonts/ZCOOLKuaiLe-Regular.woff2`（约 830 KB），本地加载不依赖 Google Fonts。为兼容 Pages 子路径，`@font-face` 由 `src/app/layout.tsx` 动态注入。

配色保持原版高饱和粉，想换就改 `src/app/globals.css` 里 `:root` 的 CSS 变量（`--pink-hero`、`--blue-sky`、`--lavender`、`--yellow-sun`、`--ink`、`--cream`）。

---

## 致谢与许可

原模板：[Nuu-maan/portfolio-template](https://github.com/Nuu-maan/portfolio-template) · **MIT License**（见 `LICENSE`，二次分发请保留版权声明）。
站酷快乐体：[ZCOOL KuaiLe](https://fonts.google.com/specimen/ZCOOL+KuaiLe) · SIL Open Font License。
吉祥物 SVG 均为原项目手绘；`avatar-placeholder.svg` 是另画的占位图，可自由替换。

⚠️ 本次交付在当前沙盒完成了字段引用、组件导出、括号平衡与包结构校验，但 npm 依赖下载受限，**未跑成完整 `npm run build`**。GitHub Actions 会在云端完整构建一次，Actions 日志就是验证结果；本地想验证执行 `npm install && npm run build`。
