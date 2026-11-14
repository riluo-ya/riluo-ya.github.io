import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 生成纯静态 out/ 目录，GitHub Pages / Vercel / Netlify / 任意静态服务器都能直接托管
  output: "export",
  reactCompiler: true,
};

export default nextConfig;
