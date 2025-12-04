import type { Metadata } from "next";
import { Syne, JetBrains_Mono, Aclonica, Prompt } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Preloader from "@/components/Preloader";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const aclonica = Aclonica({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-aclonica",
  display: "swap",
});

const prompt = Prompt({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-prompt",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Soul Studios | Creative Marketing Agency",
  description:
    "We craft high-impact short-form content that moves audiences. TikTok, Reels, VFX, and motion graphics.",
  keywords: [
    "creative agency",
    "TikTok",
    "Reels",
    "VFX",
    "motion graphics",
    "short-form content",
    "marketing",
  ],
  openGraph: {
    title: "Soul Studios | Creative Marketing Agency",
    description:
      "We craft high-impact short-form content that moves audiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${syne.variable} ${jetbrainsMono.variable} ${aclonica.variable} ${prompt.variable} bg-soul-dark text-soul-light antialiased font-syne`}>
        <SmoothScroll>
          <Preloader />
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
