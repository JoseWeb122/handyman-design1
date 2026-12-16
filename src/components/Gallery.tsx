import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { GALLERY, GALLERY_FILTERS, type GalleryItem } from "@/lib/data";
import { Eyebrow } from "@/components/ui";
import { useBodyScrollLock } from "@/lib/hooks";

export default function Gallery() {
  const [filter, setFilter] = useState<string>("All Projects");
  const [index, setIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All Projects" ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter],
  );

  useBodyScrollLock(index !== null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length],
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, close, next, prev]);

  const current: GalleryItem | null = index === null ? null : (items[index] ?? null);

  return (
    <section id="work" className="relative overflow-hidden bg-oat py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[26rem] w-[26rem] rounded-full bg-cream/70"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="reveal max-w-2xl">
            <Eyebrow>Project Gallery</Eyebrow>
            <h2 className="mt-5 text-[2.1rem] leading-[1.07] text-ink sm:text-[2.6rem] lg:text-[3.2rem]">
              Real Work. <span className="text-forest italic">Beautiful Results.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft sm:text-[1.05rem]">
              A collection of handyman and home-improvement photography representing the type of work we handle.
              Select a category to filter the gallery, then tap any image to view it larger.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="reveal mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects by category">
          {GALLERY_FILTERS.map((f) => {
            const isActive = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setFilter(f);
                  setIndex(null);
                }}
                className={cn(
                  "rounded-full border px-5 py-2.5 font-sans text-[0.74rem] font-semibold tracking-[0.1em] uppercase transition-all duration-400",
                  isActive
                    ? "border-forest bg-forest text-oat shadow-[0_10px_24px_-14px_rgba(38,62,48,0.9)]"
                    : "border-forest/20 bg-white/60 text-ink-soft hover:border-forest/50 hover:text-forest",
                )}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Masonry grid */}
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {items.map((item, i) => (
            <figure
              key={item.id}
              className="reveal group relative break-inside-avoid overflow-hidden rounded-[1.35rem] border border-forest/10 bg-white shadow-soft"
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View ${item.title} larger`}
                className="block w-full cursor-zoom-in"
              >
                <div className={cn("relative overflow-hidden", item.tall ? "aspect-[3/4]" : "aspect-[4/3]")}>
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category} project example`}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/10 to-transparent opacity-0 transition-opacity duration-600 group-hover:opacity-100"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-oat/92 px-3 py-1.5 font-sans text-[0.6rem] font-semibold tracking-[0.2em] text-forest-deep uppercase backdrop-blur-sm">
                    {item.category}
                  </span>
                  <span className="absolute right-4 bottom-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-oat text-forest-deep opacity-0 transition-all duration-600 group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <figcaption className="absolute bottom-4 left-4 translate-y-3 text-left opacity-0 transition-all duration-600 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-display text-[1.15rem] text-oat">{item.title}</p>
                  </figcaption>
                </div>
              </button>
            </figure>
          ))}
        </div>

        <p className="reveal mt-10 rounded-xl bg-cream px-5 py-4 text-center text-[0.78rem] leading-relaxed text-ink-soft">
          Gallery images are representative placeholders showing typical handyman work. They will be replaced with
          photographs of Brian's own completed projects before launch.
        </p>
      </div>

      {/* ------------------------------------------------- Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} — enlarged view`}
        >
          <div className="absolute inset-0 bg-forest-deep/92 backdrop-blur-md" onClick={close} />

          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute top-5 right-5 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-oat/25 text-oat transition-colors hover:bg-oat hover:text-forest-deep"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="absolute left-3 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-oat/25 text-oat transition-colors hover:bg-oat hover:text-forest-deep sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="absolute right-3 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-oat/25 text-oat transition-colors hover:bg-oat hover:text-forest-deep sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="relative z-[5] flex max-h-full w-full max-w-5xl flex-col items-center">
            <img
              key={current.id}
              src={current.image}
              alt={`${current.title} — ${current.category} project example`}
              className="max-h-[62vh] w-auto rounded-2xl object-contain shadow-2xl sm:max-h-[68vh]"
              decoding="async"
            />

            <div className="mt-7 w-full max-w-2xl rounded-2xl border border-oat/15 bg-forest/25 px-6 py-5 text-center">
              <p className="font-sans text-[0.62rem] font-semibold tracking-[0.28em] text-sage uppercase">
                {current.category}
              </p>
              <h3 className="mt-2 text-[1.5rem] text-oat sm:text-[1.8rem]">{current.title}</h3>
              <p className="mx-auto mt-3 max-w-xl text-[0.86rem] leading-relaxed text-oat/70">
                {current.description}
              </p>
              <p className="mt-4 font-sans text-[0.7rem] tracking-[0.18em] text-oat/45 uppercase">
                {index! + 1} / {items.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
