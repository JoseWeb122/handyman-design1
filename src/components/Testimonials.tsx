import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from "lucide-react";
import { cn } from "@/utils/cn";
import { TESTIMONIALS } from "@/lib/data";
import { Button, Eyebrow } from "@/components/ui";

/* ============================================================ TESTIMONIALS */

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % total), 7500);
    return () => window.clearInterval(t);
  }, [paused, total]);

  const go = (dir: number) => setI((v) => (v + dir + total) % total);

  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-32">
      <div className="container-x relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Customer Feedback</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] leading-[1.07] text-ink sm:text-[2.6rem] lg:text-[3.2rem]">
            Peace of Mind Starts With <span className="text-forest italic">the Right Help.</span>
          </h2>
        </div>

        <div
          className="reveal relative mx-auto mt-14 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-forest/10 bg-oat px-7 py-11 shadow-soft sm:px-14 sm:py-14">
            <Quote
              className="absolute top-8 left-8 h-12 w-12 text-sage/40 sm:h-16 sm:w-16"
              aria-hidden="true"
              strokeWidth={1.2}
            />

            <div className="relative">
              {TESTIMONIALS.map((t, idx) => (
                <blockquote
                  key={idx}
                  aria-hidden={idx !== i}
                  className={cn(
                    "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    idx === i ? "relative opacity-100 blur-0" : "pointer-events-none absolute inset-0 opacity-0 blur-sm",
                  )}
                >
                  <div className="flex items-center justify-center gap-1.5" aria-label="Sample 5 star rating">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-wood text-wood" aria-hidden="true" />
                    ))}
                  </div>

                  <p className="mx-auto mt-7 max-w-2xl text-center font-display text-[1.25rem] leading-[1.6] text-ink italic sm:text-[1.55rem]">
                    “{t.text}”
                  </p>

                  <footer className="mt-8 text-center">
                    <p className="font-sans text-[0.9rem] font-semibold text-forest">{t.name}</p>
                    <p className="mt-1 font-sans text-[0.74rem] tracking-[0.12em] text-ink-soft uppercase">
                      {t.location}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/25 text-forest transition-all duration-400 hover:bg-forest hover:text-oat"
            >
              <ChevronLeft className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2.5" role="group" aria-label="Choose testimonial">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={idx === i}
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500",
                    idx === i ? "w-8 bg-forest" : "w-2 bg-forest/25 hover:bg-forest/50",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/25 text-forest transition-all duration-400 hover:bg-forest hover:text-oat"
            >
              <ChevronRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>

          <p className="mx-auto mt-8 max-w-xl text-center text-[0.76rem] leading-relaxed text-ink-soft">
            The reviews above are clearly-labelled placeholders. Genuine customer reviews — with permission to
            publish — will replace them before the site goes live. No ratings or review scores are claimed.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ SERVICE AREA */

function MapVisual() {
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Illustrative map graphic with location pins">
      <defs>
        <linearGradient id="bth-map-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4F0E6" />
          <stop offset="100%" stopColor="#EAE5D8" />
        </linearGradient>
        <pattern id="bth-map-grid" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M34 0H0v34" fill="none" stroke="#496B52" strokeWidth="0.7" opacity="0.14" />
        </pattern>
      </defs>

      <rect width="520" height="420" fill="url(#bth-map-bg)" />
      <rect width="520" height="420" fill="url(#bth-map-grid)" />

      {/* parks / green spaces */}
      <circle cx="92" cy="96" r="54" fill="#A5B59D" opacity="0.3" />
      <circle cx="436" cy="318" r="62" fill="#A5B59D" opacity="0.25" />
      <path d="M0 372h520" stroke="#A5B59D" strokeWidth="16" opacity="0.22" />

      {/* roads */}
      <g stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" opacity="0.95">
        <path d="M-10 210 H530" />
        <path d="M150 -10 V430" />
        <path d="M370 -10 V430" />
        <path d="M-10 90 L530 60" />
        <path d="M-10 320 C160 300 340 340 530 300" />
      </g>
      <g stroke="#496B52" strokeWidth="1.1" opacity="0.28" strokeDasharray="7 9">
        <path d="M-10 210 H530" />
        <path d="M150 -10 V430" />
      </g>

      {/* blocks */}
      <g fill="#496B52" opacity="0.09">
        <rect x="176" y="24" width="66" height="60" rx="6" />
        <rect x="262" y="112" width="80" height="70" rx="6" />
        <rect x="40" y="236" width="74" height="58" rx="6" />
        <rect x="196" y="236" width="60" height="60" rx="6" />
        <rect x="396" y="120" width="66" height="58" rx="6" />
        <rect x="290" y="330" width="82" height="56" rx="6" />
      </g>

      {/* pins */}
      {[
        { x: 260, y: 150, main: true },
        { x: 128, y: 268 },
        { x: 402, y: 208 },
      ].map((p, idx) => (
        <g key={idx} transform={`translate(${p.x} ${p.y})`}>
          {p.main && (
            <>
              <circle r="34" fill="#496B52" opacity="0.12">
                <animate attributeName="r" values="26;40;26" dur="3.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.2;0.04;0.2" dur="3.6s" repeatCount="indefinite" />
              </circle>
              <circle r="26" fill="#496B52" opacity="0.1" />
            </>
          )}
          <path
            d="M0 -30 C-13 -30 -22 -21 -22 -9 C-22 4 0 24 0 24 C0 24 22 4 22 -9 C22 -21 13 -30 0 -30 Z"
            fill={p.main ? "#263E30" : "#496B52"}
          />
          <circle cy="-9" r="8" fill="#F4F0E6" />
        </g>
      ))}
    </svg>
  );
}

export function ServiceArea() {
  return (
    <section className="relative overflow-hidden bg-oat py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="reveal reveal-left relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[1.75rem] rounded-tl-[4.5rem] border border-forest/10 shadow-lift">
              <div className="aspect-[5/4] w-full">
                <MapVisual />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[1.4rem] rounded-tl-[4rem] border border-forest/10"
              />
            </div>

            <div className="absolute -right-2 -bottom-6 w-52 rounded-2xl bg-forest p-5 shadow-lift sm:-right-6 sm:w-60">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-oat" aria-hidden="true" />
                <p className="font-sans text-[0.62rem] font-semibold tracking-[0.24em] text-oat uppercase">
                  Service Area
                </p>
              </div>
              <p className="mt-2.5 text-[0.82rem] leading-relaxed text-oat/75">
                Availability confirmed on enquiry — get in touch with your area.
              </p>
            </div>
          </div>

          <div className="reveal reveal-right order-1 lg:order-2">
            <Eyebrow>Where We Work</Eyebrow>
            <h2 className="mt-5 text-[2.1rem] leading-[1.07] text-ink sm:text-[2.6rem] lg:text-[3.1rem]">
              Helping Homeowners Take Better Care of <span className="text-forest italic">Their Homes.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ink-soft sm:text-[1.05rem]">
              Looking for dependable handyman help? Get in touch to discuss your project and confirm service
              availability in your area.
            </p>

            <ul className="mt-9 space-y-4">
              {[
                "Tell us your suburb or area with your enquiry",
                "We confirm whether the location and project are covered",
                "If it's a fit, we arrange a time that works for you",
              ].map((line, i) => (
                <li key={line} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream font-sans text-[0.7rem] font-semibold text-forest">
                    0{i + 1}
                  </span>
                  <span className="text-[0.92rem] leading-relaxed text-ink">{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="#quote" size="lg">
                Check Service Availability
              </Button>
              <p className="font-sans text-[0.75rem] tracking-[0.06em] text-ink-soft">
                No address or radius published yet
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
