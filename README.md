# 日落-ya 的个人主页 · Y2K 中文版

基于 [Nuu-maan/portfolio-template](https://github.com/Nuu-maan/portfolio-template)（MIT）改造的个人名片版：
**全站简体中文 · 五屏全留 · 原版高饱和粉配色 · 本地化站酷快乐体**。

名字、身份、四个入口都已填好，拉下来就能跑。

| 屏 | 内容 |
| --- | --- |
| 第一屏 | 「嗨，我是 日落-ya」+ 一句话简介 + 四个快捷入口 |
| 第二屏 | 我常用的（开发向 / 创作向 / 生活向标签墙） |
| 第三屏 | 关于我（三句介绍 + 最近在玩 / 在听 / 在看） |
| 第四屏 | 我的链接（GitHub / 邮箱 / 哔哩哔哩 / 抖音 大按钮，只写平台名） |
| 第五屏 | 有空来聊（两个邮箱 + 三个平台） |

---

## 跑起来

```bash
npm install
npm run dev        # http://localhost:3000，改文件自动刷新
npm run build      # 生产构建，产物在 out/
```

已开启 `output: "export"`，`out/` 是纯静态文件，不需要 Node 后端。

**部署**
- GitHub Pages：把 `out/` 里的内容推到 `你的用户名.github.io` 仓库 → Settings → Pages → 从 main 分支部署
- Vercel / Netlify：导入仓库，框架选 Next.js，其余默认，点一下就上线

## 想改内容，只动一个文件

根目录 **`portfolio.config.ts`** 是全站唯一数据源：

```ts
identity.name / fullName   // 首屏巨型字、页面标题
identity.role              // 身份短句（山东音游玩家一枚）
identity.greeting / bio    // 招呼语、副标题
identity.about             // 关于我的三句话
identity.location          // 地区（山东）
social                     // 四个平台的地址与账号名、两个邮箱
recent                     // 最近在玩 / 在听 / 在看
links                      // 第四屏大按钮（label / url / 配色 / 吉祥物）
stack.chips                // 我常用的三组标签
marquees / copy            // 跑马灯、章节标题、按钮文字
```

想换名字，全局搜索 `日落-ya` 替换即可。

## 字体

中文大字用 **站酷快乐体（ZCOOL KuaiLe，OFL）**，已裁剪成 `public/fonts/ZCOOLKuaiLe-Regular.woff2`（约 830 KB，含 GB2312 简体汉字 + 拉丁字符 + 常用符号），**本地加载，不依赖 Google Fonts，国内访问也正常**。

正文用系统中文黑体（苹方 / 微软雅黑）回退。想换字体，改 `src/app/globals.css` 顶部的 `@font-face` 与 `--cn-display` 即可。

## 配色

保持原版高饱和粉，没动过。想换就改 `src/app/globals.css` 里 `:root` 的 CSS 变量：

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
吉祥物 SVG 均为原项目手绘，可自由重绘替换。

原 README 列过 10 个已知小问题（窄屏文字换行、低性能设备滚动掉帧等），改造时保留了原视觉与动效，这些行为也一并保留；遇到具体显示问题可参考原仓库的「known UI bugs」章节。

⚠️ 本次交付未在当前沙盒完成 `npm run build` 实测（依赖下载受限），改动集中在文案、配置与第四屏结构；本地执行 `npm install && npm run build` 即可验证。
