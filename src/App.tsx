import { useCallback, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import { Craftsmanship, Process, WhyChoose } from "@/components/Sections";
import Gallery from "@/components/Gallery";
import { ServiceArea, Testimonials } from "@/components/Testimonials";
import QuoteSection from "@/components/QuoteSection";
import { Faq, FinalCta, Footer } from "@/components/Faq";
import { useRevealObserver, scrollToSection } from "@/lib/hooks";

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px]" aria-hidden="true">
      <div
        className="h-full bg-gradient-to-r from-forest via-sage to-wood transition-[width] duration-150 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed right-5 bottom-5 z-[85] flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 bg-oat text-forest shadow-lift transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-forest hover:text-oat ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 19V5m0 0-6 6m6-6 6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function App() {
  const [selectedService, setSelectedService] = useState("");

  useRevealObserver();

  // Support hash links on first paint
  useEffect(() => {
    if (window.location.hash) {
      const t = window.setTimeout(() => scrollToSection(window.location.hash), 400);
      return () => window.clearTimeout(t);
    }
  }, []);

  const requestService = useCallback((title: string) => {
    setSelectedService(title);
    window.setTimeout(() => scrollToSection("#quote"), 120);
  }, []);

  return (
    <div className="min-h-screen bg-oat text-ink antialiased">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-oat"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Services onRequestService={requestService} />
        <Craftsmanship />
        <WhyChoose />
        <Gallery />
        <Process />
        <Testimonials />
        <ServiceArea />
        <QuoteSection selectedService={selectedService} onServiceChange={setSelectedService} />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
