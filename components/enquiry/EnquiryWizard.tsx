"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ZodTypeAny } from "zod";
import { categories, categoryBySlug, type CategorySlug } from "@/content/categories";
import { site } from "@/content/site";
import {
  borrowerTypeLabels,
  borrowerTypes,
  fieldErrors,
  legalTypes,
  parseAmount,
  propertyTypes,
  stepBorrower,
  stepCategory,
  stepCompany,
  stepContact,
  stepDeal,
  stepResidential,
  timescales,
  type BorrowerType,
} from "@/lib/enquiry-schema";
import { SELECT_CATEGORY_EVENT } from "@/lib/enquiry-events";
import { trackEvent } from "@/components/consent/GtmLoader";
import { ErrorSummary, RadioCards, SelectField, TextArea, TextField } from "@/components/ui/Field";
import { Turnstile } from "@/components/enquiry/Turnstile";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "tbb_enquiry_v1";

type Data = {
  category: CategorySlug | "";
  borrowerType: BorrowerType | "";
  companyName: string;
  companyNumber: string;
  legalType: string;
  amount: string;
  purpose: string;
  exitPlan: string;
  propertyType: string;
  propertyLocation: string;
  propertyValue: string;
  timescale: string;
  occupancy: "yes" | "no" | "";
  personalBorrowing: "yes" | "no" | "unsure" | "";
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
  website: string; // honeypot
};

const empty: Data = {
  category: "",
  borrowerType: "",
  companyName: "",
  companyNumber: "",
  legalType: "",
  amount: "",
  purpose: "",
  exitPlan: "",
  propertyType: "",
  propertyLocation: "",
  propertyValue: "",
  timescale: "",
  occupancy: "",
  personalBorrowing: "",
  firstName: "",
  lastName: "",
  role: "",
  email: "",
  phone: "",
  marketingConsent: false,
  website: "",
};

type StepKey = "category" | "borrower" | "company" | "deal" | "residential" | "contact";
const STEPS: { key: StepKey; title: string; schema: ZodTypeAny }[] = [
  { key: "category", title: "What kind of funding?", schema: stepCategory },
  { key: "borrower", title: "Who is borrowing?", schema: stepBorrower },
  { key: "company", title: "About the company", schema: stepCompany },
  { key: "deal", title: "About the deal", schema: stepDeal },
  { key: "residential", title: "Two quick checks", schema: stepResidential },
  { key: "contact", title: "Your details", schema: stepContact },
];

const labels: Record<string, string> = {
  category: "Funding type",
  borrowerType: "Borrower",
  companyName: "Company name",
  companyNumber: "Registration number",
  legalType: "Legal type",
  amount: "Amount",
  purpose: "Purpose",
  exitPlan: "Repayment plan",
  propertyType: "Property or security",
  propertyLocation: "Location",
  propertyValue: "Value",
  timescale: "Timescale",
  occupancy: "Occupancy",
  personalBorrowing: "Personal borrowing",
  firstName: "First name",
  lastName: "Last name",
  role: "Role",
  email: "Email",
  phone: "Phone",
};

type Result = { reference: string };
type CompaniesHouseHit = { name: string; status: string } | null;

export function EnquiryWizard({ turnstileSiteKey, initialCategory }: { turnstileSiteKey?: string; initialCategory?: string }) {
  const [data, setData] = useState<Data>(empty);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [outOfScope, setOutOfScope] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [token, setToken] = useState("");
  const [chHit, setChHit] = useState<CompaniesHouseHit>(null);
  const [hydrated, setHydrated] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const firstRender = useRef(true);
  const reduce = useReducedMotion();

  // Restore from sessionStorage, then apply ?category= / initialCategory.
  useEffect(() => {
    let restored: { data?: Partial<Data>; step?: number } = {};
    try {
      restored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
    } catch {
      /* ignore */
    }
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("category") ?? initialCategory;
    const valid = fromUrl && categoryBySlug(fromUrl) ? (fromUrl as CategorySlug) : undefined;
    const next = { ...empty, ...(restored.data ?? {}), website: "" };
    if (valid) next.category = valid;
    setData(next);
    let s = typeof restored.step === "number" ? Math.min(Math.max(restored.step, 0), STEPS.length - 1) : 0;
    if (valid && s === 0) s = 1;
    setStep(s);
    setHydrated(true);
  }, [initialCategory]);

  // Persist (never persist the honeypot).
  useEffect(() => {
    if (!hydrated || result || outOfScope) return;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ data: { ...data, website: "" }, step }));
  }, [data, step, hydrated, result, outOfScope]);

  // Chips elsewhere on the page.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      if (!categoryBySlug(slug)) return;
      setData((d) => ({ ...d, category: slug as CategorySlug }));
      setResult(null);
      setOutOfScope(false);
      setErrors({});
      setStep((s) => (s === 0 ? 1 : s));
    };
    window.addEventListener(SELECT_CATEGORY_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_CATEGORY_EVENT, onSelect);
  }, []);

  // Move focus to the step heading on step change (not on first render).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    const top = rootRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) rootRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [step, outOfScope, result, reduce]);

  const set = useCallback(<K extends keyof Data>(key: K, value: Data[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const rest = { ...e };
      delete rest[key as string];
      return rest;
    });
    if (!started.current) {
      started.current = true;
      trackEvent("enquiry_started");
    }
  }, []);

  const current = STEPS[step];
  const category = data.category ? categoryBySlug(data.category) : undefined;

  const validate = (): boolean => {
    const payload = { ...data, marketingConsent: data.marketingConsent };
    const r = current.schema.safeParse(payload);
    if (r.success) {
      setErrors({});
      return true;
    }
    setErrors(fieldErrors(r.error));
    requestAnimationFrame(() => summaryRef.current?.focus());
    return false;
  };

  const next = () => {
    if (!validate()) return;
    if (current.key === "borrower" && data.borrowerType === "individual") {
      // Out of scope: stop here. Nothing is stored or sent.
      sessionStorage.removeItem(STORAGE_KEY);
      setOutOfScope(true);
      return;
    }
    if (step < STEPS.length - 1) setStep(step + 1);
    else void submit();
  };

  const back = () => {
    setErrors({});
    setServerError(null);
    if (step > 0) setStep(step - 1);
  };

  const lookupCompany = async () => {
    setChHit(null);
    const n = data.companyNumber.toUpperCase().replace(/[\s-]/g, "");
    if (!/^(SC|NI|OC|SO|NC)?\d{6,8}$/.test(n)) return;
    try {
      const res = await fetch(`/api/companies-house?number=${encodeURIComponent(n.padStart(8, "0"))}`);
      if (!res.ok) return;
      const j = (await res.json()) as { found?: boolean; name?: string; status?: string };
      if (j.found && j.name) setChHit({ name: j.name, status: j.status ?? "" });
    } catch {
      /* optional feature — ignore */
    }
  };

  const submit = async () => {
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, turnstileToken: token, landingPage: window.location.pathname }),
      });
      const j = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
        errors?: Record<string, string>;
        message?: string;
        outOfScope?: boolean;
      };
      if (res.ok && j.ok && j.reference) {
        sessionStorage.removeItem(STORAGE_KEY);
        trackEvent("enquiry_submitted", data.category || undefined);
        trackEvent("generate_lead", data.category || undefined);
        setResult({ reference: j.reference });
        return;
      }
      if (j.outOfScope) {
        setOutOfScope(true);
        return;
      }
      if (j.errors && Object.keys(j.errors).length) {
        setErrors(j.errors);
        // Jump back to the first step with an error.
        const firstField = Object.keys(j.errors)[0];
        const idx = STEPS.findIndex((s) => {
          const shape = "shape" in s.schema ? (s.schema as unknown as { shape: Record<string, unknown> }).shape : (s.schema as unknown as { innerType: () => { shape: Record<string, unknown> } }).innerType().shape;
          return firstField in shape;
        });
        if (idx >= 0 && idx !== step) setStep(idx);
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setServerError(
        j.message ??
          "Something went wrong and your enquiry was not sent. Please try again, or email us at " + site.company.email + ".",
      );
    } catch {
      setServerError(`We couldn't reach our server. Please check your connection and try again, or email ${site.company.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  const restart = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setData(empty);
    setStep(0);
    setErrors({});
    setOutOfScope(false);
    setResult(null);
    setServerError(null);
  };

  // ---------------------------------------------------------------- render

  const progress = result ? 100 : ((step + (outOfScope ? 1 : 0)) / STEPS.length) * 100;

  return (
    <div ref={rootRef} className="scroll-mt-28 border border-rule bg-ink-2" data-testid="enquiry-wizard">
      {/* Progress */}
      <div className="border-b border-rule px-5 py-4 md:px-8">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span aria-live="polite">
            {result ? "Enquiry received" : outOfScope ? "Not a fit" : `Step ${step + 1} of ${STEPS.length}`}
          </span>
          {category && !result && !outOfScope && <span>{category.name}</span>}
        </div>
        <div
          className="mt-3 h-1 bg-rule"
          role="progressbar"
          aria-label="Enquiry progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="h-full bg-lime transition-[width] duration-500 ease-out" style={{ width: `${Math.max(progress, 4)}%` }} />
        </div>
      </div>

      <div className="px-5 py-8 md:px-8 md:py-10">
        <AnimatePresence mode="wait" initial={false}>
          {result ? (
            <motion.div key="done" {...fade(reduce)}>
              <Confirmation reference={result.reference} headingRef={headingRef} onRestart={restart} />
            </motion.div>
          ) : outOfScope ? (
            <motion.div key="oos" {...fade(reduce)}>
              <OutOfScope headingRef={headingRef} onBack={() => { setOutOfScope(false); setStep(1); }} />
            </motion.div>
          ) : (
            <motion.form
              key={current.key}
              {...fade(reduce)}
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <h3 ref={headingRef} tabIndex={-1} className="display text-display-sm outline-none">
                {current.title}
              </h3>
              <div className="mt-8">
                <ErrorSummary errors={errors} labels={labels} summaryRef={summaryRef} />

                {current.key === "category" && (
                  <RadioCards
                    name="category"
                    legend="What kind of funding?"
                    legendAsHeading
                    value={data.category}
                    onChange={(v) => set("category", v)}
                    error={errors.category}
                    options={categories.map((c) => ({ value: c.slug, label: c.name, note: c.tagline, tag: c.number }))}
                  />
                )}

                {current.key === "borrower" && (
                  <RadioCards
                    name="borrowerType"
                    legend="Who is borrowing?"
                    legendAsHeading
                    hint="The borrower is the legal entity that would take on the debt."
                    value={data.borrowerType}
                    onChange={(v) => set("borrowerType", v)}
                    error={errors.borrowerType}
                    options={borrowerTypes.map((b) => ({ value: b, label: borrowerTypeLabels[b] }))}
                  />
                )}

                {current.key === "company" && (
                  <div className="space-y-6">
                    <TextField
                      id="f-companyName"
                      name="companyName"
                      label="Company name"
                      autoComplete="organization"
                      value={data.companyName}
                      onChange={(e) => set("companyName", e.target.value)}
                      error={errors.companyName}
                    />
                    <div>
                      <TextField
                        id="f-companyNumber"
                        name="companyNumber"
                        label="Companies House registration number"
                        hint="Eight characters, for example 01234567 or SC123456."
                        optional={data.borrowerType === "other"}
                        mono
                        autoComplete="off"
                        autoCapitalize="characters"
                        spellCheck={false}
                        value={data.companyNumber}
                        onChange={(e) => set("companyNumber", e.target.value)}
                        onBlur={lookupCompany}
                        error={errors.companyNumber}
                      />
                      {chHit && (
                        <div className="mt-3 flex flex-wrap items-center gap-3 border border-rule px-4 py-3 text-sm" aria-live="polite">
                          <span className="eyebrow text-muted">companies house</span>
                          <span className="font-semibold">{chHit.name}</span>
                          {chHit.status && <span className="text-muted">{chHit.status}</span>}
                          {chHit.name.toLowerCase() !== data.companyName.trim().toLowerCase() && (
                            <button type="button" className="ml-auto underline underline-offset-2" onClick={() => set("companyName", chHit.name)}>
                              Use this name
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                    <SelectField
                      id="f-legalType"
                      name="legalType"
                      label="Borrower's legal type"
                      options={legalTypes}
                      value={data.legalType}
                      onChange={(e) => set("legalType", e.target.value)}
                      error={errors.legalType}
                    />
                  </div>
                )}

                {current.key === "deal" && (
                  <div className="space-y-6">
                    <TextField
                      id="f-amount"
                      name="amount"
                      label="How much does the company want to raise?"
                      hint="An approximate figure is fine. We work with requests from £500,000."
                      prefix="£"
                      mono
                      inputMode="numeric"
                      autoComplete="off"
                      value={data.amount}
                      onChange={(e) => set("amount", e.target.value)}
                      onBlur={() => {
                        const n = parseAmount(data.amount);
                        if (Number.isFinite(n) && n > 0) set("amount", n.toLocaleString("en-GB"));
                      }}
                      error={errors.amount}
                    />
                    <TextArea
                      id="f-purpose"
                      name="purpose"
                      label="What is the funding for?"
                      hint="For example: buying a mixed-use building at auction, then refurbishing and letting it."
                      value={data.purpose}
                      onChange={(e) => set("purpose", e.target.value)}
                      error={errors.purpose}
                    />
                    {category?.propertyBacked && (
                      <div className="grid gap-6 md:grid-cols-2">
                        <SelectField
                          id="f-propertyType"
                          name="propertyType"
                          label="Property or security"
                          options={propertyTypes}
                          value={data.propertyType}
                          onChange={(e) => set("propertyType", e.target.value)}
                          error={errors.propertyType}
                        />
                        <TextField
                          id="f-propertyLocation"
                          name="propertyLocation"
                          label="Town or postcode area"
                          hint="For example: Leeds, or LS1."
                          value={data.propertyLocation}
                          onChange={(e) => set("propertyLocation", e.target.value)}
                          error={errors.propertyLocation}
                        />
                        <TextField
                          id="f-propertyValue"
                          name="propertyValue"
                          label="Estimated value or purchase price"
                          optional
                          prefix="£"
                          mono
                          inputMode="numeric"
                          value={data.propertyValue}
                          onChange={(e) => set("propertyValue", e.target.value)}
                          error={errors.propertyValue}
                          className="md:col-span-2"
                        />
                      </div>
                    )}
                    <TextArea
                      id="f-exitPlan"
                      name="exitPlan"
                      label="How will the borrowing be repaid?"
                      hint="For example: sale of the units, or refinance onto a term facility once let."
                      optional
                      rows={3}
                      value={data.exitPlan}
                      onChange={(e) => set("exitPlan", e.target.value)}
                      error={errors.exitPlan}
                    />
                    <SelectField
                      id="f-timescale"
                      name="timescale"
                      label="When does the company need the funding?"
                      options={timescales}
                      value={data.timescale}
                      onChange={(e) => set("timescale", e.target.value)}
                      error={errors.timescale}
                    />
                  </div>
                )}

                {current.key === "residential" && (
                  <div className="space-y-10">
                    <p className="max-w-xl text-off-white/80">
                      We only introduce commercial borrowing. These answers help us route your enquiry correctly.
                    </p>
                    <RadioCards
                      name="occupancy"
                      legend="Will anyone connected to the borrower live in the property?"
                      hint="For example a director, shareholder or a member of their family."
                      columns={2}
                      value={data.occupancy}
                      onChange={(v) => set("occupancy", v)}
                      error={errors.occupancy}
                      options={[
                        { value: "no", label: "No" },
                        { value: "yes", label: "Yes" },
                      ]}
                    />
                    <RadioCards
                      name="personalBorrowing"
                      legend="Is any of the borrowing personal rather than for the business?"
                      columns={2}
                      value={data.personalBorrowing}
                      onChange={(v) => set("personalBorrowing", v)}
                      error={errors.personalBorrowing}
                      options={[
                        { value: "no", label: "No, it's all for the business" },
                        { value: "yes", label: "Yes, some of it is personal" },
                        { value: "unsure", label: "I'm not sure" },
                      ]}
                    />
                  </div>
                )}

                {current.key === "contact" && (
                  <div className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <TextField id="f-firstName" name="firstName" label="First name" autoComplete="given-name" value={data.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} />
                      <TextField id="f-lastName" name="lastName" label="Last name" autoComplete="family-name" value={data.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} />
                    </div>
                    <TextField id="f-role" name="role" label="Your role" hint="For example: Director, Finance Director." autoComplete="organization-title" value={data.role} onChange={(e) => set("role", e.target.value)} error={errors.role} />
                    <TextField id="f-email" name="email" type="email" label="Business email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
                    <TextField id="f-phone" name="phone" type="tel" label="Phone" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} />

                    {/* Honeypot — hidden from people and assistive tech. */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                      <label htmlFor="f-website">Website</label>
                      <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => set("website", e.target.value)} />
                    </div>

                    <div className="border-t border-rule pt-6">
                      <label className="flex cursor-pointer items-start gap-4">
                        <input
                          type="checkbox"
                          name="marketingConsent"
                          checked={data.marketingConsent}
                          onChange={(e) => set("marketingConsent", e.target.checked)}
                          className="mt-1 size-5 shrink-0 accent-lime"
                        />
                        <span className="text-sm text-off-white/85">
                          <span className="font-semibold text-off-white">Optional:</span> send me occasional emails about
                          company funding guides and updates from The Big Borrow. You can unsubscribe at any time. This
                          doesn&apos;t affect your enquiry.
                        </span>
                      </label>
                    </div>

                    <div className="space-y-3 text-sm text-off-white/75">
                      <p>
                        We&apos;ll use these details to review your enquiry and contact you about it. Before anything is shared
                        with a brokerage, we&apos;ll tell you which brokerage, how we&apos;re paid and how your data will be shared.
                        Read our{" "}
                        <Link href="/legal/privacy" className="underline underline-offset-2" target="_blank">
                          privacy notice
                        </Link>
                        .
                      </p>
                      <p className="font-semibold text-off-white" data-disclosure>
                        {site.disclosure}
                      </p>
                    </div>

                    <Turnstile siteKey={turnstileSiteKey} onToken={setToken} />
                  </div>
                )}

                {serverError && (
                  <div role="alert" className="mt-8 border-2 border-coral p-4 text-sm">
                    {serverError}
                  </div>
                )}
              </div>

              <div className="mt-10 flex items-center justify-between gap-4 border-t border-rule pt-6">
                {step > 0 ? (
                  <button type="button" onClick={back} className="inline-flex min-h-12 items-center gap-2 px-1 font-semibold text-off-white/80 hover:text-off-white">
                    <span aria-hidden="true">←</span> Back
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className={cn(
                    "inline-flex min-h-12 items-center gap-3 bg-lime px-7 font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[0.04em] text-ink uppercase transition-colors hover:bg-off-white",
                    "disabled:cursor-wait disabled:opacity-60",
                  )}
                >
                  {current.key === "contact" ? (submitting ? "Sending…" : "Send enquiry") : "Continue"}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function fade(reduce: boolean | null) {
  return reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.1 } }
    : {
        initial: { opacity: 0, x: 16 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -16 },
        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
      };
}

function OutOfScope({ headingRef, onBack }: { headingRef: React.Ref<HTMLHeadingElement>; onBack: () => void }) {
  return (
    <div data-testid="out-of-scope">
      <h3 ref={headingRef} tabIndex={-1} className="display text-display-sm outline-none">
        We only work with companies
      </h3>
      <div className="mt-6 max-w-xl space-y-4 text-off-white/85">
        <p>
          Thank you for your interest. The Big Borrow introduces borrowing for UK limited companies, SPVs and eligible
          LLPs only, so we can&apos;t help with borrowing by individuals or sole traders.
        </p>
        <p>
          For personal or residential borrowing, a regulated mortgage or financial adviser is the right place to start.
          The government-backed MoneyHelper service has free, impartial guidance on choosing one.
        </p>
        <p className="text-sm text-muted">We haven&apos;t stored or sent any of the details you entered.</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="https://www.moneyhelper.org.uk/en/homes/buying-a-home/how-to-choose-the-right-mortgage-adviser"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 border border-off-white/40 px-5 font-semibold hover:border-off-white"
        >
          MoneyHelper guidance <span aria-hidden="true">↗</span>
        </a>
        <button type="button" onClick={onBack} className="inline-flex min-h-12 items-center gap-2 px-1 font-semibold text-off-white/80 hover:text-off-white">
          <span aria-hidden="true">←</span> Change my answer
        </button>
      </div>
    </div>
  );
}

function Confirmation({ reference, headingRef, onRestart }: { reference: string; headingRef: React.Ref<HTMLHeadingElement>; onRestart: () => void }) {
  return (
    <div data-testid="confirmation">
      <p className="eyebrow text-muted">your reference</p>
      <p className="mt-2 font-mono text-3xl text-lime md:text-4xl" data-testid="reference">
        {reference}
      </p>
      <h3 ref={headingRef} tabIndex={-1} className="display mt-8 text-display-sm outline-none">
        Thank you. We&apos;ve received your enquiry.
      </h3>
      <ol className="mt-8 max-w-xl space-y-5">
        {[
          ["01", "We'll review your enquiry for fit. We may contact you if we need anything else."],
          ["02", "If it suits a specialist brokerage, we'll tell you which one, how we're paid and how your data will be shared."],
          ["03", "Nothing is passed on without that step. If your enquiry isn't a fit, we'll tell you."],
        ].map(([n, t]) => (
          <li key={n} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-rule pt-4 text-off-white/85">
            <span className="font-mono text-sm text-muted">{n}</span>
            <span>{t}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-off-white/75">We&apos;ve sent a copy to your email. Please quote your reference if you contact us.</p>
      <p className="mt-6 text-sm font-semibold" data-disclosure>
        {site.disclosure}
      </p>
      <button type="button" onClick={onRestart} className="mt-8 text-sm text-off-white/70 underline underline-offset-2 hover:text-off-white">
        Start another enquiry
      </button>
    </div>
  );
}
