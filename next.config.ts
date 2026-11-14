import type { NextConfig } from "next";

/**
 * PAGES_BASE_PATH 由 GitHub Actions（configure-pages）在构建时注入：
 *  - 仓库叫「用户名.github.io」→ 空，站点在根路径，无需任何改动
 *  - 仓库叫别的名字 → "/仓库名"，自动给资源和链接加上前缀
 * 本地开发时该变量不存在，等同于空，一切照常。
 */
const raw = (process.env.PAGES_BASE_PATH ?? "").trim();
const basePath = raw === "/" ? "" : raw.replace(/\/$/, "");

const nextConfig: NextConfig = {
  // 生成纯静态 out/ 目录，GitHub Pages / Vercel / Netlify / 任意静态服务器都能直接托管
  output: "export",
  ...(basePath ? { basePath } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
  // 供客户端组件拼接头像等 public/ 资源路径
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  reactCompiler: true,
};

export default nextConfig;
