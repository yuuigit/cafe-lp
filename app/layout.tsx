import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORIGIN Coffee · Specialty Coffee Roasters",
  description:
    "Specialty coffee roasters sourcing exceptional beans from around the world. Single-origin, seasonal, and crafted with intention. Visit us in Tokyo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
