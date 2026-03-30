import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Suyash Kumar Sharma | Software Engineer",
  description: "Portfolio of Suyash Kumar Sharma, a passionate Full Stack Software Engineer specializing in backend systems and artificial intelligence.",
};

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";

const Cursor = dynamic(() => import("@/components/Cursor"));
const UniverseBackground = dynamic(() => import("@/components/UniverseBackground"));
const GlobalHUD = dynamic(() => import("@/components/GlobalHUD"));

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground bg-mesh">
        <Cursor />
        <UniverseBackground />
        <GlobalHUD />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
