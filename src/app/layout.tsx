import type { Metadata } from "next";
import { Noto_Sans_KR, Playfair_Display } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "박용환 | 시민운동가 · 데이터 기반 활동가",
  description: "원칙과 데이터로 변화를 만드는 시민운동가 박용환의 공식 웹사이트",
  keywords: ["박용환", "시민운동가", "용인블루", "데이터 기반 활동가", "시민단체"],
  openGraph: {
    title: "박용환 | 시민운동가",
    description: "원칙과 데이터로 변화를 만드는 시민운동가",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body
        className={`${notoSansKR.variable} ${playfair.variable} font-sans antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
