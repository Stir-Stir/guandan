import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guandan",
  description: "An online Guandan game prototype built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
