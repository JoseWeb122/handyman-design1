import type { ReactNode } from "react";
import { Hammer } from "lucide-react";
import { cn } from "@/utils/cn";
import { scrollToSection } from "@/lib/hooks";

/* ------------------------------------------------------------------ Logo */

export function LogoMark({
  className,
  tone = "forest",
  size = "md",
}: {
  className?: string;
  tone?: "forest" | "oat";
  size?: "sm" | "md" | "lg";
}) {
  const dims = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const text = size === "lg" ? "text-[1.05rem]" : size === "sm" ? "text-[0.7rem]" : "text-[0.85rem]";
  const icon = size === "lg" ? "h-[19px] w-[19px]" : size === "sm" ? "h-[12px] w-[12px]" : "h-[15px] w-[15px]";
  const gap = size === "lg" ? "gap-[5px]" : "gap-[3px]";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-[0.7rem]",
        dims,
        tone === "forest"
          ? "bg-forest text-oat shadow-[0_6px_18px_-8px_rgba(38,62,48,0.65)]"
          : "bg-oat text-forest-deep",
        className,
      )}
    >
      <span
        className={cn("flex items-center justify-center font-display font-bold leading-none tracking-tight", text, gap)}
      >
        <span>B</span>
        <Hammer className={cn(icon, "-rotate-[35deg] translate-y-[1px]")} strokeWidth={2.6} aria-hidden="true" />
        <span>H</span>
      </span>
      <span
        className={cn(
          "pointer-events-none absolute inset-[3px] rounded-[0.55rem] border",
          tone === "forest" ? "border-oat/20" : "border-forest/15",
        )}
      />
    </span>
  );
}

export function Logo({ tone = "dark", size = "md" }: { tone?: "dark" | "light"; size?: "sm" | "md" | "lg" }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark tone={tone === "dark" ? "forest" : "oat"} size={size} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-semibold tracking-tight",
            size === "lg" ? "text-[1.35rem]" : size === "sm" ? "text-[0.95rem]" : "text-[1.1rem]",
            tone === "dark" ? "text-ink" : "text-oat",
          )}
        >
          Brian The Handyman
        </span>
        <span
          className={cn(
            "mt-[5px] font-sans font-medium uppercase",
            size === "lg" ? "text-[0.62rem] tracking-[0.34em]" : "text-[0.55rem] tracking-[0.3em]",
            tone === "dark" ? "text-forest" : "text-sage",
          )}
        >
          Services
        </span>
      </span>
    </span>
  );
}

/* ---------------------------------------------------------------- Button */

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost" | "light" | "lightOutline";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

const VARIANTS: Record<string, string> = {
  primary:
    "bg-forest text-oat hover:bg-forest-deep shadow-[0_10px_28px_-14px_rgba(38,62,48,0.85)] hover:shadow-[0_16px_36px_-14px_rgba(38,62,48,0.9)]",
  outline: "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-oat",
  ghost: "text-forest hover:text-forest-deep",
  light: "bg-oat text-forest-deep hover:bg-white shadow-[0_10px_28px_-14px_rgba(0,0,0,0.5)]",
  lightOutline: "border border-oat/40 text-oat hover:bg-oat hover:text-forest-deep",
};

const SIZES: Record<string, string> = {
  sm: "px-4 py-2.5 text-[0.78rem]",
  md: "px-6 py-3.5 text-[0.85rem]",
  lg: "px-8 py-4 text-[0.88rem]",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-sans font-semibold tracking-[0.06em] uppercase transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/18 to-transparent transition-transform duration-[900ms] ease-out group-hover/btn:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href && href.startsWith("#")) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={classes}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(href);
          onClick?.();
        }}
      >
        {inner}
      </a>
    );
  }

  if (href) {
    return (
      <a href={href} aria-label={ariaLabel} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} aria-label={ariaLabel} className={classes}>
      {inner}
    </button>
  );
}

/* --------------------------------------------------------------- Headings */

export function Eyebrow({ children, tone = "dark", className }: { children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.34em]",
        tone === "dark" ? "text-forest" : "text-sage",
        className,
      )}
    >
      <span className={cn("h-px w-8", tone === "dark" ? "bg-forest/50" : "bg-sage/50")} aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "reveal max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow tone={tone} className={align === "center" ? "justify-center" : ""}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={cn(
          "mt-5 text-[2rem] leading-[1.08] sm:text-[2.5rem] lg:text-[3.1rem]",
          tone === "dark" ? "text-ink" : "text-oat",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-6 text-[1rem] leading-relaxed sm:text-[1.05rem]",
            tone === "dark" ? "text-ink-soft" : "text-oat/70",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* ----------------------------------------------------------- Decorations */

export function SawtoothDivider({ className, tone = "#496B52" }: { className?: string; tone?: string }) {
  return (
    <svg
      className={cn("pointer-events-none absolute h-3 w-40", className)}
      viewBox="0 0 160 12"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M0 11 L10 1 L20 11 L30 1 L40 11 L50 1 L60 11 L70 1 L80 11 L90 1 L100 11 L110 1 L120 11 L130 1 L140 11 L150 1 L160 11"
        stroke={tone}
        strokeWidth="1.4"
        strokeLinejoin="round"
        opacity="0.45"
      />
    </svg>
  );
}

export function CrosshatchPattern({ className, color = "#496B52" }: { className?: string; color?: string }) {
  return (
    <svg className={cn("pointer-events-none absolute", className)} aria-hidden="true">
      <defs>
        <pattern id="bth-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke={color} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bth-hatch)" />
    </svg>
  );
}
