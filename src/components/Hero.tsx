import { ArrowRight, BadgeCheck, Hammer, HeartHandshake, Ruler, Sparkles, Star } from "lucide-react";
import { IMG } from "@/lib/data";
import { Button, SawtoothDivider } from "@/components/ui";
import { useParallax } from "@/lib/hooks";

const TRUST_ITEMS = [
  { icon: BadgeCheck, title: "Dependable Service", text: "Turning up when agreed and doing what was promised." },
  { icon: Ruler, title: "Attention to Detail", text: "Careful measuring, prepping and finishing on every task." },
  { icon: Hammer, title: "Professional Workmanship", text: "The right tools and the right approach for the job." },
  { icon: HeartHandshake, title: "Customer-Focused Approach", text: "Listening first, then finding the practical solution." },
];

export default function Hero() {
  const { ref, offset } = useParallax<HTMLDivElement>(38);
  const badge = useParallax<HTMLDivElement>(-22);

  return (
    <>
      <section id="home" className="relative overflow-hidden bg-oat pt-32 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-32 h-[38rem] w-[38rem] rounded-full bg-cream/80 blur-[2px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -left-52 h-[26rem] w-[26rem] rounded-full border border-forest/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-cream/60"
        />

        <div className="container-x relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 xl:gap-20">
            {/* -------------------------------------------------- Copy */}
            <div className="reveal reveal-left relative">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/20 bg-oat/70 py-2 pr-5 pl-3 backdrop-blur-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-oat">
                  <Hammer className="h-3 w-3 -rotate-[35deg]" aria-hidden="true" />
                </span>
                <span className="font-sans text-[0.66rem] font-semibold tracking-[0.28em] text-forest uppercase">
                  Brian The Handyman Services
                </span>
              </span>

              <h1 className="mt-8 text-[2.65rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3.6rem] lg:text-[4.3rem] xl:text-[4.8rem]">
                Your Home Deserves
                <span className="relative mt-1 block">
                  <span className="relative z-10">
                    A <em className="font-medium text-forest italic">Helping</em> Hand.
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 h-3 w-[72%] text-sage/70"
                    viewBox="0 0 300 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 8C60 3 120 2 180 5c40 2 80 3 118 1"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-9 max-w-xl text-[1.02rem] leading-[1.75] text-ink-soft sm:text-[1.1rem]">
                From everyday repairs to home improvements, Brian delivers dependable handyman services with
                attention to detail and pride in every project.
              </p>

              <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button href="#quote" size="lg">
                  Request a Free Quote
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
                <Button href="#services" variant="outline" size="lg">
                  Explore Our Services
                </Button>
              </div>

              <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-forest/12 pt-7">
                <Sparkles className="h-4 w-4 text-wood" aria-hidden="true" />
                <p className="font-display text-[1.05rem] text-forest italic sm:text-[1.15rem]">
                  Reliable Service. Quality Work. Peace of Mind.
                </p>
              </div>
            </div>

            {/* ------------------------------------------------- Image */}
            <div className="relative">
              <div
                ref={ref}
                className="reveal reveal-right relative mx-auto w-full max-w-[34rem] lg:max-w-none"
                >
                <div className="relative overflow-hidden rounded-[1.75rem] rounded-tr-[4.5rem] shadow-lift">
                  <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[5/5.6]">
                    <img
                      src={IMG.hero}
                      alt="Professional handyman in work clothing carrying a toolbox inside a bright modern home"
                      className="h-full w-full scale-105 object-cover"
                      style={{ transform: `translate3d(0, ${offset * -0.4}px, 0) scale(1.08)` }}
                      loading="eager" fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/35 via-transparent to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[1.4rem] rounded-tr-[4rem] border border-oat/25"
                  />
                </div>

                {/* Overlapping info card */}
                <div className="absolute -bottom-7 -left-3 w-[16.5rem] rounded-2xl bg-forest p-6 shadow-lift sm:-left-8 sm:w-[18.5rem] sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <Star className="h-4 w-4 fill-oat text-oat" aria-hidden="true" />
                    <p className="font-display text-[1.15rem] text-oat">Quality Workmanship</p>
                  </div>
                  <p className="mt-2.5 text-[0.82rem] leading-relaxed text-oat/75">
                    Every project deserves attention to detail.
                  </p>
                  <SawtoothDivider className="-bottom-px left-6 w-24 text-oat" tone="#F4F0E6" />
                </div>

                {/* Rotating badge */}
                <div
                  ref={badge.ref}
                  className="absolute -top-6 -right-2 hidden h-28 w-28 sm:block lg:-right-6"
                  style={{ transform: `translate3d(0, ${badge.offset}px, 0)` }}
                >
                  <div className="relative flex h-full w-full items-center justify-center">
                    <svg
                      viewBox="0 0 120 120"
                      className="animate-spin-slow absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <defs>
                        <path id="bth-circle" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
                      </defs>
                      <circle cx="60" cy="60" r="52" fill="#F4F0E6" opacity="0.95" />
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#496B52" strokeWidth="1" opacity="0.35" />
                      <text fontSize="8.4" fill="#496B52" letterSpacing="2.6" fontFamily="Inter, sans-serif">
                        <textPath href="#bth-circle" startOffset="0%">
                          BTH · DEPENDABLE · DETAIL · CARE ·
                        </textPath>
                      </text>
                    </svg>
                    <Hammer className="h-6 w-6 -rotate-[35deg] text-forest" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- Trust strip */}
      <section aria-label="What you can expect" className="relative border-y border-forest/12 bg-cream">
        <div className="container-x">
          <ul className="grid divide-forest/12 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-x">
            {TRUST_ITEMS.map((item, i) => (
              <li
                key={item.title}
                className="reveal group flex items-start gap-4 px-0 py-8 sm:px-7 lg:px-8"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest/15 bg-oat text-forest transition-all duration-500 group-hover:border-forest group-hover:bg-forest group-hover:text-oat">
                  <item.icon className="h-[19px] w-[19px]" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[1.05rem] text-ink">{item.title}</p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
