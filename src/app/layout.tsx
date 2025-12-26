import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "우양신소재 | Wooyang Advanced Materials",
    template: "%s | 우양신소재",
  },
  description:
    "산업용 호스, 특수 섬유, 반도체 소재 전문 기업. 30년 이상의 기술력으로 최적의 솔루션을 제공합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
