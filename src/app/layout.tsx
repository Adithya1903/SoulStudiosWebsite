import type { Metadata } from "next";
import { Syne, JetBrains_Mono, Aclonica, Prompt, Raleway, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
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

// Brand font for "SOUL STUDIOS" wordmark
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-raleway",
  display: "swap",
});

// Body font for all other text
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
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
      <body className={`${syne.variable} ${jetbrainsMono.variable} ${aclonica.variable} ${prompt.variable} ${raleway.variable} ${inter.variable} bg-soul-dark text-soul-light antialiased font-syne`}>
        <SmoothScroll>
          <Preloader />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
