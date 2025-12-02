import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Preloader from "@/components/Preloader";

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
      <body className="bg-soul-dark text-soul-light antialiased">
        <SmoothScroll>
          <Preloader />
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
