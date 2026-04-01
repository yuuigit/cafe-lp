import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORIGIN Coffee · スペシャルティコーヒーロースターズ",
  description:
    "世界中から厳選したシングルオリジン豆を直接仕入れ、スモールバッチで自家焙煎するスペシャルティコーヒーロースターズ。下北沢にて営業中。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
