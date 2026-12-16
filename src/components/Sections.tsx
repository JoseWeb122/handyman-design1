import { ArrowRight, ClipboardList, MessageSquareHeart, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { IMG } from "@/lib/data";
import { Button, CrosshatchPattern, Eyebrow, SawtoothDivider } from "@/components/ui";
import { useParallax } from "@/lib/hooks";

/* ============================================================ CRAFTSMANSHIP */

export function Craftsmanship() {
  const { ref, offset } = useParallax<HTMLDivElement>(34);

  return (
    <section id="about" className="relative overflow-hidden bg-forest-deep py-24 sm:py-28 lg:py-32">
      <CrosshatchPattern className="top-0 right-0 h-72 w-72 opacity-[0.07]" color="#F4F0E6" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-forest/40 blur-3xl"
      />

      <div className="container-x relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow tone="light" className="justify-center">
            Featured Craftsmanship
          </Eyebrow>
          <h2 className="mt-5 text-[2.1rem] leading-[1.08] text-oat sm:text-[2.7rem] lg:text-[3.3rem]">
            Good Work Shows in <span className="text-sage italic">the Details.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed text-oat/70 sm:text-[1.05rem]">
            Every home has its own needs. The goal is simple: provide practical solutions, take care of the details,
            and leave every project looking its best.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
          {/* Large image */}
          <div ref={ref} className="reveal reveal-scale relative overflow-hidden rounded-[1.75rem] rounded-bl-[4.5rem]">
            <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-[16/12]">
              <img
                src={IMG.craftLarge}
                alt="Hands in work gloves carefully applying plaster to an interior wall during a home improvement"
                className="h-full w-full object-cover"
                style={{ transform: `translate3d(0, ${offset * -0.35}px, 0) scale(1.08)` }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-forest-deep/45 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-oat/95 px-5 py-4 backdrop-blur-sm sm:bottom-7 sm:left-7">
              <p className="font-sans text-[0.62rem] font-semibold tracking-[0.26em] text-forest uppercase">
                Surface Preparation
              </p>
              <p className="mt-1.5 font-display text-[1.05rem] text-ink">The step that decides the finish</p>
            </div>
          </div>

          {/* Two supporting images + copy */}
          <div className="flex flex-col gap-6 lg:gap-8">
            <div className="reveal relative flex-1 overflow-hidden rounded-[1.5rem] rounded-tr-[3.5rem]">
              <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-[16/10]">
                <img
                  src={IMG.craftA}
                  alt="Tradesperson drilling into a wall to install a fixture inside a home"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-forest-deep/80 px-3.5 py-1.5 font-sans text-[0.62rem] font-semibold tracking-[0.22em] text-oat uppercase backdrop-blur-sm">
                Fixings done right
              </span>
            </div>

            <div className="reveal relative flex-1 overflow-hidden rounded-[1.5rem] rounded-br-[3.5rem]">
              <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-[16/10]">
                <img
                  src={IMG.craftB}
                  alt="Close-up of a well-organised tool belt with hand tools"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-forest-deep/80 px-3.5 py-1.5 font-sans text-[0.62rem] font-semibold tracking-[0.22em] text-oat uppercase backdrop-blur-sm">
                Tools for the task
              </span>
            </div>
          </div>
        </div>

        <div className="reveal mt-14 flex flex-col items-center gap-6 rounded-[1.5rem] border border-oat/15 bg-forest/25 px-7 py-9 sm:flex-row sm:justify-between sm:px-10">
          <div className="max-w-xl text-center sm:text-left">
            <p className="font-display text-[1.3rem] leading-snug text-oat sm:text-[1.5rem]">
              Have a project in mind?
            </p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-oat/65">
              Tell us what you're planning and we'll work out the practical next step together.
            </p>
          </div>
          <Button href="#quote" variant="light" size="lg" className="shrink-0">
            Let's Discuss Your Project
            <ArrowRight
              className="h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ WHY CHOOSE BTH */

const REASONS = [
  {
    n: "01",
    icon: Sparkles,
    title: "Personal Attention",
    text: "Every project deserves care, communication, and attention to detail.",
  },
  {
    n: "02",
    icon: ClipboardList,
    title: "Practical Solutions",
    text: "Straightforward help for the repairs and improvements your home needs.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Quality-Focused Work",
    text: "A commitment to doing the job carefully and professionally.",
  },
  {
    n: "04",
    icon: MessageSquareHeart,
    title: "Easy Communication",
    text: "Clear communication from the first inquiry through project completion.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-oat py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-cream/70"
      />
      <div className="container-x relative">
        <div className="reveal max-w-2xl">
          <Eyebrow>Why Choose BTH</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] leading-[1.07] text-ink sm:text-[2.6rem] lg:text-[3.2rem]">
            Reliable Help. <span className="text-forest italic">Thoughtful Workmanship.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-7">
          {REASONS.map((reason, i) => (
            <article
              key={reason.n}
              className="reveal group relative overflow-hidden rounded-[1.4rem] border border-forest/10 bg-white/75 p-7 shadow-soft transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-forest/25 hover:bg-white hover:shadow-lift"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span
                aria-hidden="true"
                className="absolute -top-6 -right-2 font-display text-[5rem] leading-none text-cream transition-colors duration-600 group-hover:text-sage/45"
              >
                {reason.n}
              </span>

              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-oat transition-transform duration-600 group-hover:-rotate-6 group-hover:scale-105">
                <reason.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </span>

              <p className="relative mt-6 font-sans text-[0.64rem] font-semibold tracking-[0.24em] text-sage uppercase">
                {reason.n}
              </p>
              <h3 className="relative mt-2 text-[1.3rem] leading-snug text-ink">{reason.title}</h3>
              <p className="relative mt-3 text-[0.88rem] leading-relaxed text-ink-soft">{reason.text}</p>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[3px] w-0 bg-forest transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== PROCESS */

const STEPS = [
  {
    n: "01",
    title: "Tell Us What You Need",
    text: "Share a few details about your repair or home improvement project.",
    icon: Wrench,
  },
  {
    n: "02",
    title: "Discuss Your Project",
    text: "Connect with Brian to discuss the work, requirements, and next steps.",
    icon: MessageSquareHeart,
  },
  {
    n: "03",
    title: "Get the Job Done",
    text: "Move forward with a practical solution for your home.",
    icon: ShieldCheck,
  },
];

export function Process() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-32">
      <SawtoothDivider className="top-10 right-10 hidden w-32 text-forest/25 lg:block" />
      <div className="container-x relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">How It Works</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] leading-[1.07] text-ink sm:text-[2.6rem] lg:text-[3.2rem]">
            Getting Help Is <span className="text-forest italic">Simple.</span>
          </h2>
        </div>

        <div className="relative mt-16 lg:mt-20">
          {/* connector line */}
          <div
            aria-hidden="true"
            className="absolute top-8 left-[10%] hidden h-px w-[80%] bg-gradient-to-r from-transparent via-forest/30 to-transparent lg:block"
          />

          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step, i) => (
              <li
                key={step.n}
                className="reveal relative flex flex-col items-center text-center"
                style={{ transitionDelay: `${i * 140}ms` }}
              >
                <div className="relative">
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-forest/20 bg-oat text-forest shadow-[0_10px_30px_-16px_rgba(38,62,48,0.7)]">
                    <step.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 -right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-forest font-sans text-[0.7rem] font-semibold text-oat"
                  >
                    {step.n}
                  </span>
                </div>

                <p className="mt-7 font-sans text-[0.64rem] font-semibold tracking-[0.28em] text-sage uppercase">
                  Step {step.n}
                </p>
                <h3 className="mt-2.5 text-[1.4rem] leading-snug text-ink">{step.title}</h3>
                <p className="mt-3 max-w-xs text-[0.9rem] leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="reveal mt-16 flex justify-center">
          <Button href="#quote" size="lg" variant="primary">
            Start With Step One
            <ArrowRight
              className="h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  );
}
