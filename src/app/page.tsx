import dynamic from "next/dynamic";
import InfiniteMarquee from "@/components/InfiniteMarquee";
import Clients from "@/components/sections/Clients";
import IPhoneCarousel from "@/components/sections/iPhoneCarousel";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

// Dynamic import for 3D component to avoid SSR issues
const Hero3D = dynamic(() => import("@/components/sections/Hero3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen items-center justify-center bg-[#050505]">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-purple-500" />
        <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[#888888]">
          Loading experience...
        </p>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Hero3D />
      {/* Trust Marquee - Bridge between Hero and Portfolio */}
      <div className="relative -mt-32 bg-[#050505] py-16">
        <InfiniteMarquee text="TRUSTED BY VISIONARIES" speed={25} />
      </div>
      <Clients />
      <IPhoneCarousel />
      <Portfolio />
      <About />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
