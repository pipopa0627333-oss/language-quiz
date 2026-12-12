import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "プログラミング言語を学ぶ",
  description: "Java・C#・Python・JavaScript・TypeScript を学べるクイズアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}