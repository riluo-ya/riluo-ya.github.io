# 日落-ya 的个人主页 · Y2K 中文版

基于 [Nuu-maan/portfolio-template](https://github.com/Nuu-maan/portfolio-template)（MIT）改造的个人名片版：
**全站简体中文 · 五屏全留 · 原版高饱和粉配色 · 本地化站酷快乐体**。

名字、身份、头像占位、四个入口都已填好，拉下来就能跑；**自动部署配置也已内置**，推到 GitHub 就会自己上线。

| 屏 | 内容 |
| --- | --- |
| 第一屏 | 圆形贴纸头像 +「嗨，我是 日落-ya」+ 一句话简介 + 四个快捷入口 |
| 第二屏 | 我常用的（开发向 / 创作向 / 生活向标签墙） |
| 第三屏 | 关于我（介绍卡 + 放大的签名句 + 最近在玩 / 在听 / 在看） |
| 第四屏 | 我的链接（GitHub / 邮箱 / 哔哩哔哩 / 抖音 大按钮，只写平台名） |
| 第五屏 | 有空来聊（两个邮箱 + 三个平台） |

---

## 🚀 部署到 GitHub Pages（推荐，不用装 Node）

包里已经放好 `.github/workflows/deploy.yml`，GitHub 的机器会帮你 `npm install` + 构建 + 发布，你本地什么都不用装。

### 1. 新建仓库

GitHub 右上角 **New repository**：

- **Repository name 建议填 `你的用户名.github.io`**（比如 `riluo-ya.github.io`）
  → 网址最干净：`https://你的用户名.github.io/`
- 选 **Public**（免费账号的 Pages 要求公开仓库）
- 不要勾选 Add a README / .gitignore / license，保持空仓库

> 起别的名字也行，网址会变成 `https://你的用户名.github.io/仓库名/`。
> 配置里做了自动适配，子路径不会白屏，字体和头像也不会丢。

### 2. 把文件推上去

解压 zip，进入文件夹，命令行执行：

```bash
git init
git add .
git commit -m "我的个人主页"
git branch -M main
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

不想敲命令就用 **GitHub Desktop**：Add Local Repository 选这个文件夹，Commit 后 Push 即可。

⚠️ 用网页版「Add file → Upload files」的话，**别漏掉 `.github` 文件夹和 `public/.nojekyll` 这两个隐藏项**——漏了 `.github/workflows/deploy.yml` 就不会自动构建。命令行 / Desktop 最省心。

### 3. 打开 Pages

仓库 → **Settings** → 左侧 **Pages** → **Build and deployment** → Source 选 **GitHub Actions**（不是 "Deploy from a branch"）。

选完不用保存，回到 **Actions** 标签页，会看到「部署到 GitHub Pages」正在跑，1～2 分钟变绿。

### 4. 打开网站

- 仓库名是 `用户名.github.io` → `https://用户名.github.io/`
- 其他名字 → `https://用户名.github.io/仓库名/`

Actions 那条绿色的部署记录上会直接显示网址，点一下就行。

### 以后改内容

只改 `portfolio.config.ts`，然后 commit + push，Actions 会自动重新构建上线，不用再碰任何设置。

### 出问题先看这三处

| 现象 | 检查 |
| --- | --- |
| 页面白屏 / 没样式 | Pages 的 Source 是不是选了 **GitHub Actions** |
| Actions 报权限错 | workflow 里的 `pages: write` / `id-token: write` 别删 |
| 一直不部署 | 仓库是否 **Public**；推送的是不是 `main` 分支 |

---

## 本地跑 / 其他部署方式

```bash
npm install
npm run dev        # http://localhost:3000，改文件自动刷新
npm run build      # 生产构建，产物在 out/
```

已开启 `output: "export"`，`out/` 是纯静态文件，不需要 Node 后端。

- **手动传 out/**：把 `out/` 里的内容推到仓库，Pages 选「Deploy from a branch」→ main / root。`public/.nojekyll` 已内置，会自动进 `out/`，保证 `_next` 目录不被 Jekyll 吞掉。
- **Vercel / Netlify**：导入仓库，框架选 Next.js，其余默认，点一下就上线。

## 换头像

首屏圆形贴纸现在是占位图（`public/avatar-placeholder.svg`）。换成自己的图只要两步：

1. 把图片（png / jpg / webp / svg，建议正方形）放进 `public/`，比如 `public/avatar.png`
2. 改 `portfolio.config.ts`：

```ts
identity: {
  avatar: "/avatar.png",        // ← 换成你的文件名，开头的 / 别删
  avatarAlt: "日落-ya 的头像",   // ← 无障碍说明
  ...
}
```

组件会自动做圆形裁切、粗黑描边、贴纸阴影和轻微浮动。想调大小，改 `src/app/_components/sections/Hero.tsx` 里 `w-16 h-16 sm:w-20 ...` 那串。

## 想改内容，只动一个文件

根目录 **`portfolio.config.ts`** 是全站唯一数据源：

```ts
identity.avatar / avatarAlt   // 首屏头像路径与说明
identity.name / fullName      // 首屏巨型字、页面标题
identity.role                 // 身份短句（山东音游玩家一枚）
identity.greeting / bio       // 招呼语、副标题
identity.about                // 关于我介绍卡（数组，想几句写几句）
identity.location             // 地区（山东）
social                        // 四个平台地址与账号名、两个邮箱
recent                        // 最近在玩 / 在听 / 在看
links                         // 第四屏大按钮（label / url / 配色 / 吉祥物）
stack.chips                   // 我常用的三组标签
copy.about.speech1 / speech2  // 第三屏放大的签名句
copy.about.note / meta        // 介绍卡下方的轻口吻小字、资料行
marquees / copy               // 跑马灯、章节标题、按钮文字
```

想换名字，全局搜索 `日落-ya` 替换即可。

## 字体与配色

中文大字用 **站酷快乐体（ZCOOL KuaiLe，OFL）**，已裁剪成 `public/fonts/ZCOOLKuaiLe-Regular.woff2`（约 830 KB，含 GB2312 简体汉字 + 拉丁字符 + 常用符号），**本地加载，不依赖 Google Fonts，国内访问也正常**。为了兼容 GitHub Pages 子路径，`@font-face` 由 `src/app/layout.tsx` 动态注入，字体栈定义在 `globals.css` 顶部。

配色保持原版高饱和粉，没动过。想换就改 `src/app/globals.css` 里 `:root` 的 CSS 变量：

```css
--pink-hero: #ff6f9c;   /* 主粉 */
--blue-sky:  #b9d8ff;   /* 天蓝 */
--lavender:  #cdb6ff;   /* 淡紫 */
--yellow-sun:#ffd24c;   /* 亮黄 */
--ink:       #1a1a2e;   /* 描边黑 */
--cream:     #fff6e3;   /* 奶油白 */
```

---

## 致谢与许可

原模板：[Nuu-maan/portfolio-template](https://github.com/Nuu-maan/portfolio-template) · **MIT License**（见 `LICENSE`，二次分发请保留版权声明）。
站酷快乐体：[ZCOOL KuaiLe](https://fonts.google.com/specimen/ZCOOL+KuaiLe) · SIL Open Font License。
吉祥物 SVG 均为原项目手绘；`avatar-placeholder.svg` 是另画的占位图，可自由替换。

原 README 列过 10 个已知小问题（窄屏文字换行、低性能设备滚动掉帧等），改造时保留了原视觉与动效，这些行为也一并保留；遇到具体显示问题可参考原仓库的「known UI bugs」章节。

⚠️ 本次交付未在当前沙盒完成 `npm run build` 实测（依赖下载受限）。字段引用、组件导出、括号平衡已做静态校验；GitHub Actions 会在云端完整构建，Actions 页面能看到结果。本地想验证就执行 `npm install && npm run build`。
