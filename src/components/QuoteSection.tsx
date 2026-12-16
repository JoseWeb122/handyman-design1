import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  FileImage,
  Loader2,
  Mail,
  MessageSquare,
  Paperclip,
  Phone,
  RotateCcw,
  Smartphone,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { IMG, SERVICE_OPTIONS } from "@/lib/data";
import { Eyebrow, SawtoothDivider } from "@/components/ui";

type Fields = {
  name: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  contactMethod: string;
  date: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  name: "",
  email: "",
  phone: "",
  service: "",
  description: "",
  contactMethod: "",
  date: "",
};

const CONTACT_METHODS = [
  { value: "Phone", icon: Phone },
  { value: "Email", icon: Mail },
  { value: "Text Message", icon: Smartphone },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE_RE = /^[+()\d][\d\s\-()]{5,19}$/;

function Field({
  id,
  label,
  required,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-baseline gap-1.5 font-sans text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase"
      >
        {label}
        {required ? (
          <span className="text-wood" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-[0.62rem] font-normal tracking-normal text-ink-soft">(optional)</span>
        )}
      </label>
      {children}
      {error ? (
        <p className="mt-2 flex items-center gap-1.5 text-[0.76rem] text-[#a8563c]" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p className="mt-2 text-[0.74rem] text-ink-soft">{hint}</p>
      ) : null}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border bg-white/80 px-4 py-3.5 font-sans text-[0.92rem] text-ink placeholder:text-ink-soft/60 transition-all duration-300 focus:outline-none";

export default function QuoteSection({
  selectedService,
  onServiceChange,
}: {
  selectedService: string;
  onServiceChange: (value: string) => void;
}) {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [files, setFiles] = useState<{ name: string; size: string }[]>([]);
  const [fileName, setFileName] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  // Preserve / sync the service preselected from a service card
  useEffect(() => {
    if (selectedService) {
      setValues((v) => ({ ...v, service: selectedService }));
      setErrors((e) => ({ ...e, service: undefined }));
    }
  }, [selectedService]);

  const set = <K extends keyof Fields>(key: K, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please enter your full name.";
    if (!values.email.trim()) e.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(values.email.trim())) e.email = "Please enter a valid email address, e.g. name@email.com";
    if (!values.phone.trim()) e.phone = "Please enter a phone number.";
    else if (!PHONE_RE.test(values.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (!values.service) e.service = "Please choose the type of service you need.";
    if (!values.description.trim()) e.description = "Please tell us a little about the project.";
    else if (values.description.trim().length < 12) e.description = "A few more details would really help — 12 characters or more.";
    if (!values.contactMethod) e.contactMethod = "Please choose how you'd prefer to be contacted.";
    if (values.date) {
      const chosen = new Date(values.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(chosen.getTime())) e.date = "Please enter a valid date.";
      else if (chosen < today) e.date = "Please choose today or a future date.";
    }
    return e;
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      (el as HTMLElement | null)?.focus?.();
      return;
    }
    setStatus("loading");
    window.setTimeout(() => setStatus("success"), 1500);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setFiles([]);
    setFileName("");
    onServiceChange("");
    setStatus("idle");
    if (fileRef.current) fileRef.current.value = "";
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const mapped = Array.from(list)
      .slice(0, 4)
      .map((f) => ({ name: f.name, size: `${Math.max(1, Math.round(f.size / 1024))} KB` }));
    setFiles(mapped);
  };

  const filled = [values.name, values.email, values.phone, values.service, values.description, values.contactMethod]
    .filter(Boolean).length;

  return (
    <section id="quote" className="relative overflow-hidden bg-cream py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-oat"
      />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          {/* ------------------------------------------------- Left column */}
          <div className="reveal reveal-left">
            <Eyebrow>Request a Free Quote</Eyebrow>
            <h2 className="mt-5 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.6rem] lg:text-[3.2rem]">
              Let's Take Care of That <span className="text-forest italic">To-Do List.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-ink-soft sm:text-[1.05rem]">
              Tell us a little about your project. We'll make it easy to get the conversation started.
            </p>

            <div className="relative mt-10 overflow-hidden rounded-[1.6rem] rounded-tr-[4rem] shadow-lift">
              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[4/3.1]">
                <img
                  src={IMG.quote}
                  alt="Handyman inserting a screw into a wall with a screwdriver inside a home"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6">
                <p className="font-display text-[1.15rem] leading-snug text-oat sm:text-[1.3rem]">
                  Small jobs, long lists, or one clear project.
                </p>
                <p className="mt-1.5 text-[0.82rem] text-oat/75">
                  Send the details once — no back and forth needed.
                </p>
              </div>
            </div>

            <ul className="mt-9 space-y-3.5">
              {[
                "A reply to every genuine enquiry",
                "No obligation — just a conversation first",
                "Your details are used only to respond to you",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-[0.9rem] text-ink">
                  <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-forest" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {/* ------------------------------------------------ Form column */}
          <div className="reveal reveal-right">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-forest/12 bg-oat p-6 shadow-lift sm:p-9 lg:p-10">
              <SawtoothDivider className="top-6 right-8 hidden w-24 text-forest/20 sm:block" />

              {status === "success" ? (
                <div className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-forest text-oat">
                    <CheckCircle2 className="h-9 w-9" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 text-[1.75rem] leading-snug text-ink sm:text-[2.1rem]">
                    Thank You{values.name ? `, ${values.name.split(" ")[0]}` : ""}!
                  </h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
                    Your quote request has been completed on screen. This is a front-end demonstration, so nothing
                    was transmitted to a real inbox — connect the form to your email service or CRM before launch.
                  </p>

                  <dl className="mt-8 grid w-full max-w-md gap-3 text-left">
                    {[
                      ["Service", values.service],
                      ["Preferred contact", values.contactMethod],
                      ["Preferred date", values.date || "No date specified"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-4 border-b border-forest/10 pb-2.5">
                        <dt className="font-sans text-[0.68rem] tracking-[0.16em] text-ink-soft uppercase">{k}</dt>
                        <dd className="font-sans text-[0.85rem] font-medium text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 font-sans text-[0.78rem] font-semibold tracking-[0.08em] text-oat uppercase transition-colors hover:bg-forest-deep"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" /> Submit another request
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        reset();
                        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/25 px-7 py-3.5 font-sans text-[0.78rem] font-semibold tracking-[0.08em] text-forest uppercase transition-colors hover:bg-forest hover:text-oat"
                    >
                      Browse services
                    </button>
                  </div>
                </div>
              ) : (
                <form ref={formRef} onSubmit={onSubmit} noValidate>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-sans text-[0.66rem] font-semibold tracking-[0.26em] text-forest uppercase">
                        Quote Request Form
                      </p>
                      <h3 className="mt-2.5 text-[1.5rem] leading-snug text-ink sm:text-[1.75rem]">
                        A few details to get started
                      </h3>
                    </div>
                    <span className="hidden shrink-0 rounded-full bg-cream px-3.5 py-2 font-sans text-[0.66rem] tracking-[0.14em] text-ink-soft uppercase sm:block">
                      {filled}/6 complete
                    </span>
                  </div>

                  {/* progress */}
                  <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-forest/12">
                    <div
                      className="h-full rounded-full bg-forest transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ width: `${(filled / 6) * 100}%` }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div data-field="name" tabIndex={-1} className="sm:col-span-1">
                      <Field id="q-name" label="Full Name" required error={errors.name}>
                        <input
                          type="text"
                          id="q-name"
                          name="name"
                          autoComplete="name"
                          placeholder="Jane Doe"
                          value={values.name}
                          onChange={(e) => set("name", e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          className={cn(
                            inputBase,
                            errors.name
                              ? "border-[#a8563c] focus:border-[#a8563c]"
                              : "border-forest/15 focus:border-forest focus:ring-2 focus:ring-forest/15",
                          )}
                        />
                      </Field>
                    </div>

                    <div data-field="email" tabIndex={-1}>
                      <Field id="q-email" label="Email Address" required error={errors.email}>
                        <input
                          type="email"
                          id="q-email"
                          name="email"
                          autoComplete="email"
                          placeholder="name@email.com"
                          value={values.email}
                          onChange={(e) => set("email", e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={cn(
                            inputBase,
                            errors.email
                              ? "border-[#a8563c] focus:border-[#a8563c]"
                              : "border-forest/15 focus:border-forest focus:ring-2 focus:ring-forest/15",
                          )}
                        />
                      </Field>
                    </div>

                    <div data-field="phone" tabIndex={-1}>
                      <Field id="q-phone" label="Phone Number" required error={errors.phone}>
                        <input
                          type="tel"
                          id="q-phone"
                          name="phone"
                          autoComplete="tel"
                          placeholder="(555) 000 0000"
                          value={values.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          className={cn(
                            inputBase,
                            errors.phone
                              ? "border-[#a8563c] focus:border-[#a8563c]"
                              : "border-forest/15 focus:border-forest focus:ring-2 focus:ring-forest/15",
                          )}
                        />
                      </Field>
                    </div>

                    <div data-field="service" tabIndex={-1}>
                      <Field id="q-service" label="Type of Service" required error={errors.service}>
                        <div className="relative">
                          <select
                            id="q-service"
                            name="service"
                            value={values.service}
                            onChange={(e) => {
                              set("service", e.target.value);
                              onServiceChange(e.target.value);
                            }}
                            aria-invalid={Boolean(errors.service)}
                            className={cn(
                              inputBase,
                              "appearance-none pr-11",
                              !values.service && "text-ink-soft/70",
                              errors.service
                                ? "border-[#a8563c] focus:border-[#a8563c]"
                                : "border-forest/15 focus:border-forest focus:ring-2 focus:ring-forest/15",
                            )}
                          >
                            <option value="">Select a service…</option>
                            {SERVICE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <span
                            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-forest"
                            aria-hidden="true"
                          >
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                              <path d="M1 1.5 6 6.5 11 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          </span>
                        </div>
                      </Field>
                    </div>

                    <div data-field="description" tabIndex={-1} className="sm:col-span-2">
                      <Field
                        id="q-description"
                        label="Project Description"
                        required
                        error={errors.description}
                        hint="The more detail, the better — room, task, and anything already supplied."
                      >
                        <textarea
                          id="q-description"
                          name="description"
                          rows={5}
                          placeholder="e.g. Two interior doors that stick, a shelf to hang in the hallway, and touch-up paint in the living room."
                          value={values.description}
                          onChange={(e) => set("description", e.target.value)}
                          aria-invalid={Boolean(errors.description)}
                          className={cn(
                            inputBase,
                            "resize-y",
                            errors.description
                              ? "border-[#a8563c] focus:border-[#a8563c]"
                              : "border-forest/15 focus:border-forest focus:ring-2 focus:ring-forest/15",
                          )}
                        />
                      </Field>
                    </div>

                    <div data-field="contactMethod" tabIndex={-1} className="sm:col-span-2">
                      <Field id="q-contact" label="Preferred Contact Method" required error={errors.contactMethod}>
                        <div id="q-contact" role="radiogroup" aria-label="Preferred contact method" className="grid gap-3 sm:grid-cols-3">
                          {CONTACT_METHODS.map((m) => {
                            const active = values.contactMethod === m.value;
                            return (
                              <button
                                key={m.value}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => set("contactMethod", m.value)}
                                className={cn(
                                  "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-400",
                                  active
                                    ? "border-forest bg-forest text-oat shadow-[0_10px_24px_-16px_rgba(38,62,48,0.9)]"
                                    : "border-forest/15 bg-white/70 text-ink hover:border-forest/45",
                                )}
                              >
                                <m.icon
                                  className={cn("h-[18px] w-[18px] shrink-0", active ? "text-oat" : "text-forest")}
                                  aria-hidden="true"
                                />
                                <span className="font-sans text-[0.85rem] font-medium">{m.value}</span>
                              </button>
                            );
                          })}
                        </div>
                      </Field>
                    </div>

                    <div data-field="date" tabIndex={-1} className="sm:col-span-2">
                      <Field id="q-date" label="Preferred Project Date" error={errors.date}>
                        <div className="relative">
                          <input
                            type="date"
                            id="q-date"
                            name="date"
                            value={values.date}
                            onChange={(e) => set("date", e.target.value)}
                            aria-invalid={Boolean(errors.date)}
                            className={cn(
                              inputBase,
                              "pr-11",
                              errors.date
                                ? "border-[#a8563c] focus:border-[#a8563c]"
                                : "border-forest/15 focus:border-forest focus:ring-2 focus:ring-forest/15",
                            )}
                          />
                          <CalendarDays
                            className="pointer-events-none absolute top-1/2 right-4 h-[18px] w-[18px] -translate-y-1/2 text-forest"
                            aria-hidden="true"
                          />
                        </div>
                      </Field>
                    </div>

                    {/* Photo attachment (front-end only) */}
                    <div className="sm:col-span-2">
                      <p className="mb-2 flex items-baseline gap-1.5 font-sans text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase">
                        <Paperclip className="h-3.5 w-3.5 translate-y-[1px] text-forest" aria-hidden="true" />
                        Photos
                        <span className="text-[0.62rem] font-normal tracking-normal text-ink-soft">(optional)</span>
                      </p>

                      {files.length === 0 ? (
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="group flex w-full items-center gap-4 rounded-xl border border-dashed border-forest/30 bg-white/50 px-5 py-6 text-left transition-all duration-400 hover:border-forest hover:bg-white"
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-forest transition-colors group-hover:bg-forest group-hover:text-oat">
                            <Camera className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block font-sans text-[0.88rem] font-medium text-ink">
                              Add photos of the work
                            </span>
                            <span className="mt-0.5 block text-[0.76rem] text-ink-soft">
                              Up to 4 images — visual only in this demo, nothing is uploaded
                            </span>
                          </span>
                        </button>
                      ) : (
                        <ul className="space-y-2.5">
                          {files.map((f) => (
                            <li
                              key={f.name}
                              className="flex items-center gap-3 rounded-xl border border-forest/15 bg-white/70 px-4 py-3"
                            >
                              <FileImage className="h-[18px] w-[18px] shrink-0 text-forest" aria-hidden="true" />
                              <span className="min-w-0 flex-1 truncate font-sans text-[0.85rem] text-ink">{f.name}</span>
                              <span className="font-sans text-[0.74rem] text-ink-soft">{f.size}</span>
                              <button
                                type="button"
                                aria-label={`Remove ${f.name}`}
                                onClick={() => setFiles((prev) => prev.filter((p) => p.name !== f.name))}
                                className="text-ink-soft transition-colors hover:text-[#a8563c]"
                              >
                                <X className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                          <li>
                            <button
                              type="button"
                              onClick={() => fileRef.current?.click()}
                              className="inline-flex items-center gap-2 font-sans text-[0.78rem] font-semibold tracking-[0.1em] text-forest uppercase"
                            >
                              <Paperclip className="h-3.5 w-3.5" aria-hidden="true" /> Add more
                            </button>
                          </li>
                        </ul>
                      )}

                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        multiple
                        className="sr-only"
                        onChange={(e) => {
                          addFiles(e.target.files);
                          setFileName(e.target.files?.[0]?.name ?? "");
                        }}
                        aria-label="Choose photos to attach"
                      />
                      {fileName && <span className="sr-only">Selected: {fileName}</span>}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 border-t border-forest/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-forest px-8 py-4 font-sans text-[0.82rem] font-semibold tracking-[0.08em] text-oat uppercase shadow-[0_12px_30px_-16px_rgba(38,62,48,0.95)] transition-all duration-500 hover:bg-forest-deep active:scale-[0.98] disabled:opacity-70"
                    >
                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/18 to-transparent transition-transform duration-[900ms] group-hover/btn:translate-x-full" />
                      {status === "loading" ? (
                        <>
                          <Loader2 className="relative z-10 h-4 w-4 animate-spin" aria-hidden="true" />
                          <span className="relative z-10">Sending your request…</span>
                        </>
                      ) : (
                        <>
                          <span className="relative z-10">Request My Free Quote</span>
                          <ArrowRight
                            className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center justify-center gap-2 font-sans text-[0.76rem] font-semibold tracking-[0.12em] text-ink-soft uppercase transition-colors hover:text-forest"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Reset form
                    </button>
                  </div>

                  <p className="mt-5 flex items-start gap-2 text-[0.74rem] leading-relaxed text-ink-soft">
                    <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
                    Front-end demonstration only: submissions are validated and confirmed on screen, but are not sent
                    to a real inbox. Connect this form to an email or form service before launch.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
