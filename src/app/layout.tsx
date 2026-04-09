import type { Metadata } from "next";
import { Geist_Mono, Geist, Noto_Sans_JP, Syne } from "next/font/google";
import { getSiteUrl } from "@/config/site";
import { profile } from "@/data/resume";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: `${profile.name} — 経歴・ポートフォリオ`,
  description: `${profile.title}。スキル・職歴・連絡先を掲載しています。`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${notoSansJP.variable} font-sans min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
