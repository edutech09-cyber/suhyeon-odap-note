import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "수현이의 오답노트 🎀",
  description: "하츄핑과 함께 공부해요! 중학교 국어, 영어, 수학, 과학, 역사 오답노트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className={`${notoSansKR.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
