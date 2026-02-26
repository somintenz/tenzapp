import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f97316",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tenzapp.netlify.app"),
  title: "runclub Running Crew | 함께 달리는 즐거움",
  description: "서울에서 함께 달리는 러닝크루, runclub. 매주 새로운 코스와 함께 건강한 라이프스타일을 만들어가세요.",
  keywords: ["러닝크루", "러닝", "서울 러닝", "마라톤", "runclub", "러닝 모임", "한강 러닝"],
  authors: [{ name: "runclub" }],
  creator: "runclub",
  publisher: "runclub",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://tenzapp.netlify.app",
    siteName: "runclub Running Crew",
    title: "runclub Running Crew | 함께 달리는 즐거움",
    description: "서울에서 함께 달리는 러닝크루, runclub. 매주 새로운 코스와 함께 건강한 라이프스타일을 만들어가세요.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "runclub Running Crew",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "runclub Running Crew | 함께 달리는 즐거움",
    description: "서울에서 함께 달리는 러닝크루, runclub. 매주 새로운 코스와 함께 건강한 라이프스타일을 만들어가세요.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://tenzapp.netlify.app",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
