"use client";

import { cn } from "@/lib/cn";

const inputBase =
  "w-full border bg-ink px-4 text-off-white placeholder:text-off-white/35 outline-none transition-colors focus:border-off-white aria-[invalid=true]:border-coral";

type Common = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
};

function Label({ id, label, hint, optional }: Pick<Common, "id" | "label" | "hint" | "optional">) {
  return (
    <>
      <label htmlFor={id} className="block font-semibold text-off-white">
        {label}
        {optional && <span className="ml-2 text-sm font-normal text-muted">(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
    </>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-2 flex gap-2 text-sm font-semibold text-coral">
      <span aria-hidden="true">!</span>
      {error}
    </p>
  );
}

const describedBy = (id: string, hint?: string, error?: string) =>
  [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

export function TextField({
  id,
  label,
  hint,
  error,
  optional,
  className,
  prefix,
  mono,
  ...input
}: Common & { prefix?: string; mono?: boolean } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id" | "className" | "prefix">) {
  return (
    <div className={className}>
      <Label id={id} label={label} hint={hint} optional={optional} />
      <div className="relative mt-2">
        {prefix && (
          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-mono text-muted">
            {prefix}
          </span>
        )}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          aria-required={!optional || undefined}
          className={cn(inputBase, "h-13 border-rule", prefix && "pl-9", mono && "font-mono")}
          {...input}
        />
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function TextArea({
  id,
  label,
  hint,
  error,
  optional,
  className,
  ...input
}: Common & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "className">) {
  return (
    <div className={className}>
      <Label id={id} label={label} hint={hint} optional={optional} />
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        aria-required={!optional || undefined}
        rows={4}
        className={cn(inputBase, "mt-2 border-rule py-3 leading-relaxed")}
        {...input}
      />
      <ErrorText id={id} error={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  hint,
  error,
  optional,
  className,
  options,
  placeholder = "Choose one",
  ...select
}: Common & { options: readonly string[]; placeholder?: string } & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "id" | "className">) {
  return (
    <div className={className}>
      <Label id={id} label={label} hint={hint} optional={optional} />
      <div className="relative mt-2">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          aria-required={!optional || undefined}
          className={cn(inputBase, "h-13 appearance-none border-rule pr-10")}
          {...select}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg aria-hidden="true" viewBox="0 0 10 6" className="pointer-events-none absolute top-1/2 right-4 w-2.5 -translate-y-1/2">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

/** Large radio "cards" — one question per screen. */
export function RadioCards<T extends string>({
  name,
  legend,
  hint,
  options,
  value,
  onChange,
  error,
  columns = 1,
  legendAsHeading = false,
}: {
  name: string;
  legend: string;
  hint?: string;
  options: { value: T; label: string; note?: string; tag?: string }[];
  value: T | "" | undefined;
  onChange: (v: T) => void;
  error?: string;
  columns?: 1 | 2;
  legendAsHeading?: boolean;
}) {
  const errId = `${name}-error`;
  return (
    <fieldset aria-describedby={[hint ? `${name}-hint` : "", error ? errId : ""].filter(Boolean).join(" ") || undefined}>
      <legend className={legendAsHeading ? "sr-only" : "font-semibold text-off-white"}>{legend}</legend>
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <div className={cn("mt-4 grid gap-2", columns === 2 && "sm:grid-cols-2")}>
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                "group relative flex min-h-16 cursor-pointer items-center gap-4 border px-5 py-4 transition-colors",
                checked ? "border-off-white bg-off-white text-ink" : "border-rule hover:border-off-white/60",
                error && !checked && "border-coral/60",
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border",
                  checked ? "border-ink" : "border-off-white/50",
                )}
              >
                {checked && <span className="size-2.5 rounded-full bg-ink" />}
              </span>
              <span className="flex-1">
                <span className="block font-semibold">{o.label}</span>
                {o.note && <span className={cn("block text-sm", checked ? "text-ink/70" : "text-muted")}>{o.note}</span>}
              </span>
              {o.tag && <span className={cn("font-mono text-xs", checked ? "text-ink/60" : "text-muted")}>{o.tag}</span>}
              <span className="pointer-events-none absolute inset-0 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime" />
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errId} className="mt-3 flex gap-2 text-sm font-semibold text-coral">
          <span aria-hidden="true">!</span>
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function ErrorSummary({
  errors,
  labels,
  summaryRef,
}: {
  errors: Record<string, string>;
  labels: Record<string, string>;
  summaryRef?: React.Ref<HTMLDivElement>;
}) {
  const entries = Object.entries(errors);
  if (!entries.length) return null;
  return (
    <div ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="error-summary-title" className="mb-8 border-2 border-coral p-5 outline-none">
      <h3 id="error-summary-title" className="font-[family-name:var(--font-display)] font-extrabold uppercase">
        There {entries.length === 1 ? "is a problem" : `are ${entries.length} problems`}
      </h3>
      <ul className="mt-3 space-y-1.5">
        {entries.map(([field, msg]) => (
          <li key={field}>
            <a
              href={`#${field === "_form" ? "main" : `f-${field}`}`}
              className="text-sm text-coral underline underline-offset-2"
              onClick={(e) => {
                const el = document.getElementById(`f-${field}`) ?? document.querySelector<HTMLElement>(`[name="${field}"]`);
                if (el) {
                  e.preventDefault();
                  el.focus();
                }
              }}
            >
              {labels[field] ? `${labels[field]}: ` : ""}
              {msg}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
