import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "去焦 AI",
  description: "每天 5 分钟，帮你过滤 AI 噪音，告诉你什么值得关注，什么可以忽略。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
