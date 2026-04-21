import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import Tracker from "@/components/Tracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SIG Gerüstbau GmbH — Professioneller Gerüstbau in Thüringen",
    template: "%s | SIG Gerüstbau GmbH",
  },
  description:
    "SIG Gerüstbau GmbH: Zuverlässiger Gerüstbau in Thüringen. Fassadengerüste, Raumgerüste, Sonderkonstruktionen und mehr. Jetzt kostenloses Angebot anfordern.",
  keywords: [
    "Gerüstbau Thüringen",
    "Gerüste mieten",
    "Fassadengerüst",
    "Raumgerüst",
    "Gerüstbau Erfurt",
    "SIG Gerüstbau",
    "Gerüstbau GmbH",
  ],
  authors: [{ name: "SIG Gerüstbau GmbH" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://www.siggeruestbau.de",
    siteName: "SIG Gerüstbau GmbH",
    title: "SIG Gerüstbau GmbH — Professioneller Gerüstbau in Thüringen",
    description:
      "Ihr zuverlässiger Partner für professionellen Gerüstbau in Thüringen. Schnell, sicher, kompetent.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <Tracker />
      </body>
    </html>
  );
}
