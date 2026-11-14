import type { Metadata } from "next";
import { config } from "@config";
import "./globals.css";

// 与 next.config.ts 用同一个环境变量，保证子路径部署时字体不会 404
const raw = (process.env.PAGES_BASE_PATH ?? "").trim();
const basePath = raw === "/" ? "" : raw.replace(/\/$/, "");
const fontUrl = `${basePath}/fonts/ZCOOLKuaiLe-Regular.woff2`;
const fontFace = `@font-face{font-family:"ZCOOL KuaiLe Local";src:url("${fontUrl}") format("woff2");font-weight:400;font-style:normal;font-display:swap;}`;

export const metadata: Metadata = {
  title: `${config.identity.fullName} — ${config.identity.role}`,
  description: config.identity.bio,
  keywords: ["个人主页", "00 后", config.identity.location, "音游"],
  openGraph: {
    title: `${config.identity.fullName} — ${config.identity.role}`,
    description: config.identity.bio,
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <head>
        <style dangerouslySetInnerHTML={{ __html: fontFace }} />
        <link
          rel="preload"
          href={fontUrl}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
