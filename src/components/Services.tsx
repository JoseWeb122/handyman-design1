import { useEffect, useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { SERVICES, type Service } from "@/lib/data";
import { Button, Eyebrow, SawtoothDivider } from "@/components/ui";
import { useBodyScrollLock } from "@/lib/hooks";

export default function Services({ onRequestService }: { onRequestService: (title: string) => void }) {
  const [active, setActive] = useState<Service | null>(null);

  useBodyScrollLock(Boolean(active));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="services" className="relative overflow-hidden bg-oat py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-40 h-[30rem] w-[30rem] rounded-full bg-cream/70"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="reveal max-w-2xl">
            <Eyebrow>What We Can Help With</Eyebrow>
            <h2 className="mt-5 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.6rem] lg:text-[3.2rem]">
              Making Home Maintenance <span className="text-forest italic">Easier.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ink-soft sm:text-[1.05rem]">
              Whether it's a small repair or a home improvement project, get the help you need to keep your home
              looking and working its best.
            </p>
          </div>
          <p className="reveal max-w-xs border-l-2 border-wood/50 pl-5 text-[0.84rem] leading-relaxed text-ink-soft">
            The categories below are examples of common handyman requests. Services are confirmed individually —
            just ask about your specific project.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, i) => (
            <article
              key={service.id}
              className="reveal group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white/70 shadow-soft transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-forest/25 hover:shadow-lift"
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09]"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-forest-deep/5 to-transparent opacity-90"
                />
                <span className="absolute top-4 left-4 rounded-full bg-oat/92 px-3.5 py-1.5 font-sans text-[0.65rem] font-semibold tracking-[0.22em] text-forest-deep backdrop-blur-sm">
                  SERVICE {service.number}
                </span>
                <span className="absolute bottom-4 right-4 font-display text-[2.6rem] leading-none text-oat/35">
                  {service.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-[1.3rem] leading-snug text-ink transition-colors duration-400 group-hover:text-forest">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-ink-soft">{service.short}</p>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-forest/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setActive(service)}
                    className="group/link inline-flex items-center gap-2 font-sans text-[0.76rem] font-semibold tracking-[0.14em] text-forest uppercase"
                  >
                    Learn More
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-400 group-hover/link:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestService(service.title)}
                    className="rounded-full border border-forest/20 px-4 py-2 font-sans text-[0.68rem] font-semibold tracking-[0.12em] text-forest uppercase transition-all duration-400 hover:border-forest hover:bg-forest hover:text-oat"
                  >
                    Request This
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-14 flex flex-col items-center gap-5 rounded-[1.5rem] bg-cream px-7 py-9 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left">
          <p className="max-w-xl font-display text-[1.25rem] leading-snug text-ink sm:text-[1.4rem]">
            Not sure if your job fits a category? Describe it and we'll take it from there.
          </p>
          <Button href="#quote" size="md" className="shrink-0">
            Request a Free Quote
          </Button>
        </div>
      </div>

      {/* ------------------------------------------------ Service modal */}
      {active && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} details`}
        >
          <div
            className="absolute inset-0 animate-[fadeIn_0.35s_ease-out] bg-forest-deep/55 backdrop-blur-sm"
            onClick={() => setActive(null)}
          />
          <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[1.75rem] bg-oat shadow-2xl sm:rounded-[1.75rem]">
            <div className="relative h-52 sm:h-64">
              <img
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/25 to-transparent"
              />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-oat/95 text-forest-deep transition-colors hover:bg-forest hover:text-oat"
              >
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 sm:left-9">
                <p className="font-sans text-[0.64rem] font-semibold tracking-[0.26em] text-sage uppercase">
                  Service {active.number} · {active.category}
                </p>
                <h3 className="mt-2 text-[1.7rem] leading-tight text-oat sm:text-[2.1rem]">{active.title}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <p className="text-[0.98rem] leading-[1.8] text-ink-soft">{active.long}</p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-sans text-[0.66rem] font-semibold tracking-[0.24em] text-forest uppercase">
                    Typically includes
                  </p>
                  <ul className="mt-4 space-y-3">
                    {active.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-3 text-[0.88rem] leading-snug text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-wood" strokeWidth={2.5} aria-hidden="true" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-forest p-6">
                  <SawtoothDivider className="right-5 bottom-4 w-20 text-oat" tone="#F4F0E6" />
                  <p className="font-display text-[1.2rem] leading-snug text-oat">
                    Have something like this on your list?
                  </p>
                  <p className="mt-2.5 text-[0.84rem] leading-relaxed text-oat/75">
                    Send over the details and you'll get a reply to talk it through.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onRequestService(active.title);
                      setActive(null);
                    }}
                    className={cn(
                      "mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-oat px-5 py-3",
                      "font-sans text-[0.74rem] font-semibold tracking-[0.12em] text-forest-deep uppercase transition-colors hover:bg-white",
                    )}
                  >
                    Request This Service <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <p className="mt-7 rounded-xl bg-cream px-5 py-4 text-[0.76rem] leading-relaxed text-ink-soft">
                Service categories are shown as examples of common handyman requests. Availability for specific work
                is confirmed on enquiry.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
