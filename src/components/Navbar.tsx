import { useEffect, useState } from "react";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { NAV_LINKS } from "@/lib/data";
import { Logo, LogoMark } from "@/components/ui";
import { scrollToSection, useActiveSection, useBodyScrollLock } from "@/lib/hooks";

const SECTION_IDS = ["home", "services", "about", "work", "faq"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useBodyScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    // allow the menu to start closing before the scroll for a smoother feel
    window.setTimeout(() => scrollToSection(href), open ? 180 : 0);
  };

  return (
    <>
      <header
        id="site-nav"
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "border-b border-forest/10 bg-oat/90 py-2.5 shadow-[0_8px_30px_-24px_rgba(38,62,48,0.6)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-4 lg:py-5",
        )}
      >
        <div className="container-x flex items-center justify-between gap-4">
          <a
            href="#home"
            aria-label="Brian The Handyman Services — back to top"
            onClick={(e) => {
              e.preventDefault();
              go("#home");
            }}
            className="transition-opacity hover:opacity-85"
          >
            <Logo size={scrolled ? "sm" : "md"} />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-active={active === id}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                  className={cn(
                    "link-underline font-sans text-[0.83rem] font-medium tracking-[0.03em] transition-colors duration-300",
                    active === id ? "text-forest" : "text-ink/70 hover:text-forest",
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="tel:"
              aria-label="Call Brian The Handyman Services — phone number coming soon"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-forest/25 text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-oat md:inline-flex"
              onClick={(e) => {
                e.preventDefault();
                go("#quote");
              }}
            >
              <Phone className="h-[17px] w-[17px]" aria-hidden="true" />
            </a>

            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault();
                go("#quote");
              }}
              className="group hidden items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-sans text-[0.76rem] font-semibold tracking-[0.08em] text-oat uppercase shadow-[0_12px_30px_-16px_rgba(38,62,48,0.95)] transition-all duration-500 hover:bg-forest-deep sm:inline-flex"
            >
              Get a Free Quote
              <ArrowRight
                className="h-[15px] w-[15px] transition-transform duration-500 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors duration-300 hover:bg-forest hover:text-oat lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto visible" : "pointer-events-none invisible",
        )}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-forest-deep/45 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          id="mobile-menu"
          className={cn(
            "absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-oat shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
            <LogoMark size="sm" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-oat"
            >
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-6 py-7">
            <ul className="space-y-1">
              {NAV_LINKS.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(link.href);
                    }}
                    className="group flex items-center justify-between border-b border-forest/10 py-4"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <span className="font-display text-2xl text-ink transition-colors group-hover:text-forest">
                      {link.label}
                    </span>
                    <span className="font-sans text-[0.65rem] tracking-[0.3em] text-sage">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3">
              <a
                href="#quote"
                onClick={(e) => {
                  e.preventDefault();
                  go("#quote");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 font-sans text-[0.78rem] font-semibold tracking-[0.08em] text-oat uppercase"
              >
                Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  go("#work");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 px-6 py-4 font-sans text-[0.78rem] font-semibold tracking-[0.08em] text-forest uppercase"
              >
                View Our Work
              </a>
            </div>

            <div className="mt-9 rounded-2xl bg-cream p-5">
              <p className="font-sans text-[0.68rem] font-semibold tracking-[0.24em] text-forest uppercase">
                Contact
              </p>
              <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft">
                Contact details will appear here once Brian confirms the information he'd like published.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-oat px-3 py-1.5 text-[0.7rem] text-ink-soft">
                  <Phone className="h-3 w-3" aria-hidden="true" /> Phone
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-oat px-3 py-1.5 text-[0.7rem] text-ink-soft">
                  <Mail className="h-3 w-3" aria-hidden="true" /> Email
                </span>
              </div>
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}
