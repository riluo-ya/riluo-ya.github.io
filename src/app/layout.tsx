import type { Metadata } from "next";
import { config } from "@config";
import "./globals.css";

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
        <link
          rel="preload"
          href="/fonts/ZCOOLKuaiLe-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
