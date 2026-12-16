import { useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Minus, Phone, Plus } from "lucide-react";

const SOCIALS: { name: string; path: string }[] = [
  {
    name: "Facebook",
    path: "M13.5 21v-7.2h2.5l.4-2.9h-2.9V9.1c0-.8.2-1.4 1.5-1.4h1.5V5.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H8v2.9h2.6V21h2.9Z",
  },
  {
    name: "Instagram",
    path: "M12 7.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8Zm0 7.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Zm5.6-7.4a1.03 1.03 0 1 1-2.06 0 1.03 1.03 0 0 1 2.06 0ZM8.2 3.4h7.6A4.8 4.8 0 0 1 20.6 8.2v7.6a4.8 4.8 0 0 1-4.8 4.8H8.2a4.8 4.8 0 0 1-4.8-4.8V8.2a4.8 4.8 0 0 1 4.8-4.8Zm0 1.7A3.1 3.1 0 0 0 5.1 8.2v7.6a3.1 3.1 0 0 0 3.1 3.1h7.6a3.1 3.1 0 0 0 3.1-3.1V8.2a3.1 3.1 0 0 0-3.1-3.1H8.2Z",
  },
  {
    name: "LinkedIn",
    path: "M6.9 8.9H4.3V20h2.6V8.9Zm.2-3.1a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM20 13.9c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-2.9 1.6V8.9H8.9c0 .7 0 11.1 0 11.1h2.6v-6.2c0-.3 0-.6.1-.8.2-.6.7-1.2 1.6-1.2 1.1 0 1.6.9 1.6 2.2V20h2.9v-6.1Z",
  },
  {
    name: "YouTube",
    path: "M21.3 8.2a2.4 2.4 0 0 0-1.7-1.7C18.1 6.1 12 6.1 12 6.1s-6.1 0-7.6.4A2.4 2.4 0 0 0 2.7 8.2C2.3 9.7 2.3 12 2.3 12s0 2.3.4 3.8a2.4 2.4 0 0 0 1.7 1.7c1.5.4 7.6.4 7.6.4s6.1 0 7.6-.4a2.4 2.4 0 0 0 1.7-1.7c.4-1.5.4-3.8.4-3.8s0-2.3-.4-3.8ZM10.1 15.1V8.9l5 3.1-5 3.1Z",
  },
];
import { cn } from "@/utils/cn";
import { FAQS, NAV_LINKS, SERVICES } from "@/lib/data";
import { Button, Eyebrow, Logo, SawtoothDivider } from "@/components/ui";
import { scrollToSection } from "@/lib/hooks";

/* ==================================================================== FAQ */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-oat py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal reveal-left lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Common Questions</Eyebrow>
            <h2 className="mt-5 text-[2.1rem] leading-[1.07] text-ink sm:text-[2.6rem] lg:text-[3rem]">
              Frequently <span className="text-forest italic">Asked.</span>
            </h2>
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-ink-soft">
              Answers here are kept general. For anything specific to your project, the best answer comes from a
              quick conversation.
            </p>
            <div className="mt-8 rounded-2xl bg-cream p-6">
              <p className="font-display text-[1.15rem] leading-snug text-ink">Still have a question?</p>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">
                Send it over with your quote request and you'll get a proper answer rather than a guess.
              </p>
              <div className="mt-5">
                <Button href="#quote" size="sm">
                  Ask About Your Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>

          <div className="reveal reveal-right divide-y divide-forest/12 border-y border-forest/12">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left sm:py-7"
                    >
                      <span className="flex items-start gap-4 sm:gap-6">
                        <span className="mt-1 font-sans text-[0.68rem] font-semibold tracking-[0.18em] text-sage">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-display text-[1.12rem] leading-snug transition-colors duration-300 sm:text-[1.3rem]",
                            isOpen ? "text-forest" : "text-ink group-hover:text-forest",
                          )}
                        >
                          {faq.q}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500",
                          isOpen
                            ? "rotate-180 border-forest bg-forest text-oat"
                            : "border-forest/25 text-forest group-hover:border-forest",
                        )}
                      >
                        {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className={cn(
                      "grid overflow-hidden transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 pl-0 pr-10 text-[0.92rem] leading-[1.8] text-ink-soft sm:pl-[3.1rem] sm:text-[0.95rem]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================== FINAL CTA */

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[30rem] w-[30rem] rounded-full bg-forest/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-32 h-[30rem] w-[30rem] rounded-full bg-wood/15 blur-3xl"
      />

      {/* Decorative craftsmanship line art */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#F4F0E6" strokeWidth="1.4" fill="none">
          <circle cx="120" cy="90" r="34" />
          <path d="M100 110 L140 70 M100 70 L140 110" />
          <path d="M980 320 l0 -60 l40 0 M1010 260 a10 10 0 1 0 0 0" />
          <path d="M1060 300 h80 v40 h-80 z" />
          <path d="M180 340 l70 -70 l24 24 l-70 70 z" />
          <path d="M640 60 l30 30 -30 30 -30 -30 z" />
        </g>
      </svg>

      <div className="container-x relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow tone="light" className="justify-center">
            Ready When You Are
          </Eyebrow>
          <h2 className="mt-5 text-[2.2rem] leading-[1.05] text-oat sm:text-[2.9rem] lg:text-[3.6rem]">
            Your Next Home Project <span className="text-sage italic">Starts Here.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-[1rem] leading-relaxed text-oat/70 sm:text-[1.08rem]">
            From the small things on your to-do list to the improvements you've been planning, let's get started.
          </p>

          <div className="mt-11 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Button href="#quote" variant="light" size="lg">
              Request a Free Quote
              <ArrowRight
                className="h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Button>
            <Button href="#services" variant="lightOutline" size="lg">
              View Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================= FOOTER */

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest pt-20 pb-8 text-oat/75">
      <SawtoothDivider className="top-8 right-10 hidden w-32 text-oat lg:block" tone="#F4F0E6" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-10">
          {/* Brand */}
          <div className="reveal">
            <Logo tone="light" size="md" />
            <p className="mt-6 max-w-sm text-[0.88rem] leading-relaxed text-oat/65">
              Dependable handyman services focused on practical home repairs, thoughtful improvements, and quality
              workmanship.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map((social) => (
                <span
                  key={social.name}
                  title={`${social.name} placeholder — profile link to be added`}
                  className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-oat/20 text-oat/60 transition-colors duration-400 hover:border-oat/50 hover:text-oat"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[17px] w-[17px]"
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d={social.path} />
                  </svg>
                </span>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav className="reveal" aria-label="Footer quick links">
            <p className="font-sans text-[0.66rem] font-semibold tracking-[0.26em] text-sage uppercase">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(l.href);
                    }}
                    className="group inline-flex items-center gap-1.5 text-[0.88rem] text-oat/70 transition-colors hover:text-oat"
                  >
                    {l.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#quote"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#quote");
                  }}
                  className="group inline-flex items-center gap-1.5 text-[0.88rem] text-oat/70 transition-colors hover:text-oat"
                >
                  Get a Free Quote
                  <ArrowUpRight
                    className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav className="reveal" aria-label="Footer services">
            <p className="font-sans text-[0.66rem] font-semibold tracking-[0.26em] text-sage uppercase">
              Our Services
            </p>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("#services");
                    }}
                    className="text-[0.88rem] text-oat/70 transition-colors hover:text-oat"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="reveal">
            <p className="font-sans text-[0.66rem] font-semibold tracking-[0.26em] text-sage uppercase">Contact</p>
            <ul className="mt-5 space-y-4">
              {[
                { icon: Phone, label: "Phone", value: "Number to be confirmed" },
                { icon: Mail, label: "Email", value: "Address to be confirmed" },
                { icon: MapPin, label: "Service Area", value: "Confirmed on enquiry" },
              ].map((c) => (
                <li key={c.label} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-oat/15 text-oat/70">
                    <c.icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-sans text-[0.66rem] tracking-[0.2em] text-sage uppercase">
                      {c.label}
                    </span>
                    <span className="mt-1 block text-[0.86rem] text-oat/70">{c.value}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-oat/15 bg-forest-deep/35 p-4">
              <p className="text-[0.78rem] leading-relaxed text-oat/60">
                Contact details are placeholders. They will be published once confirmed by Brian.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-oat/12 pt-7 sm:flex-row">
          <p className="text-[0.78rem] text-oat/55">
            © {year} Brian The Handyman Services. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[0.78rem] text-oat/55">Front-end demonstration website</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex items-center gap-2 font-sans text-[0.72rem] font-semibold tracking-[0.16em] text-oat/70 uppercase transition-colors hover:text-oat"
            >
              Back to top
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-oat/25 transition-all duration-400 group-hover:-translate-y-0.5 group-hover:border-oat">
                <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
