"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ErrorSummary, SelectField, TextArea, TextField } from "@/components/ui/Field";
import { Turnstile } from "@/components/enquiry/Turnstile";
import { site } from "@/content/site";

type FieldDef =
  | { name: string; label: string; type: "text" | "email" | "tel"; optional?: boolean; autoComplete?: string; hint?: string }
  | { name: string; label: string; type: "textarea"; optional?: boolean; hint?: string }
  | { name: string; label: string; type: "select"; options: readonly string[]; optional?: boolean; hint?: string };

/** Generic small form (Partner, Contact) posting JSON to an API route. */
export function SimpleForm({
  endpoint,
  fields,
  submitLabel,
  successTitle,
  successBody,
  turnstileSiteKey,
}: {
  endpoint: string;
  fields: FieldDef[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
  turnstileSiteKey?: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const labels = Object.fromEntries(fields.map((f) => [f.name, f.label]));
  const set = (k: string, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => Object.fromEntries(Object.entries(e).filter(([key]) => key !== k)));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken: token }),
      });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string>; message?: string };
      if (res.ok && j.ok) {
        setDone(true);
        requestAnimationFrame(() => doneRef.current?.focus());
      } else if (j.errors) {
        setErrors(j.errors);
        requestAnimationFrame(() => summaryRef.current?.focus());
      } else {
        setMessage(j.message ?? `Something went wrong. Please email ${site.company.email}.`);
      }
    } catch {
      setMessage(`We couldn't reach our server. Please try again or email ${site.company.email}.`);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="border border-rule bg-ink-2 p-6 md:p-8" role="status">
        <h3 ref={doneRef} tabIndex={-1} className="display text-display-sm outline-none">
          {successTitle}
        </h3>
        <p className="mt-4 text-off-white/80">{successBody}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="border border-rule bg-ink-2 p-6 md:p-8">
      <ErrorSummary errors={errors} labels={labels} summaryRef={summaryRef} />
      <div className="space-y-6">
        {fields.map((f) => {
          const common = {
            id: `f-${f.name}`,
            name: f.name,
            label: f.label,
            hint: f.hint,
            optional: f.optional,
            error: errors[f.name],
          };
          if (f.type === "textarea")
            return <TextArea key={f.name} {...common} rows={5} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} />;
          if (f.type === "select")
            return <SelectField key={f.name} {...common} options={f.options} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} />;
          return (
            <TextField
              key={f.name}
              {...common}
              type={f.type}
              autoComplete={f.autoComplete}
              value={values[f.name] ?? ""}
              onChange={(e) => set(f.name, e.target.value)}
            />
          );
        })}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="f-website-s">Website</label>
          <input id="f-website-s" tabIndex={-1} autoComplete="off" value={values.website ?? ""} onChange={(e) => set("website", e.target.value)} />
        </div>
        <Turnstile siteKey={turnstileSiteKey} onToken={setToken} />
        {message && (
          <div role="alert" className="border-2 border-coral p-4 text-sm">
            {message}
          </div>
        )}
        <p className="text-sm text-off-white/70">
          We&apos;ll only use these details to reply to you. See our{" "}
          <Link href="/legal/privacy" className="underline underline-offset-2">
            privacy notice
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-h-12 items-center gap-3 bg-lime px-7 font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[0.04em] text-ink uppercase transition-colors hover:bg-off-white disabled:opacity-60"
        >
          {busy ? "Sending…" : submitLabel} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
