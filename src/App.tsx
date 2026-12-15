import { About } from "@/components/About";
import { Architecture } from "@/components/Architecture";
import { Contact } from "@/components/Contact";
import { BackToTop, ScrollRail } from "@/components/Effects";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero, HeroMarquee } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Testimonials } from "@/components/Testimonials";
import { useScrollProgress } from "@/hooks/usePortfolio";

export default function App() {
  const progress = useScrollProgress();

  return (
    <div className="bg-paper text-ink relative flex min-h-screen flex-col">
      {/* reading progress */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-black/5"
      >
        <div
          className="bg-accent h-full origin-left will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <Header />

      <main className="flex-1">
        <Hero />
        <HeroMarquee />
        <Gallery />
        <About />
        <Faq />
        <Architecture />
        <Projects />
        <Skills />
        <Testimonials />
        <Contact />
      </main>

      <ScrollRail />
      <BackToTop />
    </div>
  );
}
