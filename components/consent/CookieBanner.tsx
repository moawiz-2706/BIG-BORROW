"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_SETTINGS_EVENT, readConsent, writeConsent } from "@/lib/consent";

/**
 * Cookie banner: Accept / Reject / Settings with equal prominence.
 * Non-essential cookies (analytics, marketing) stay off until accepted.
 */
export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) setVisible(true);
    else {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    }
    const open = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setSettings(true);
      setVisible(true);
      requestAnimationFrame(() => headingRef.current?.focus());
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  if (!visible) return null;

  const save = (a: boolean, m: boolean) => {
    writeConsent({ analytics: a, marketing: m });
    setVisible(false);
    setSettings(false);
  };

  const btn =
    "min-h-11 flex-1 border px-4 font-[family-name:var(--font-display)] text-xs font-extrabold uppercase tracking-[0.06em] transition-colors";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-[60] max-w-md border border-rule bg-ink-2 p-5 text-off-white shadow-2xl shadow-black/50 md:inset-x-auto md:right-6 md:bottom-6"
    >
      <h2 id="cookie-title" ref={headingRef} tabIndex={-1} className="display text-lg outline-none">
        Cookies
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-off-white/80">
        We use essential cookies to run this site. With your permission we&apos;d also use analytics cookies to see how
        it&apos;s used. We never share your enquiry details with advertising platforms.{" "}
        <Link href="/legal/cookies" className="underline underline-offset-2">
          Cookie policy
        </Link>
      </p>

      {settings && (
        <fieldset className="mt-4 space-y-3 border-t border-rule pt-4">
          <legend className="sr-only">Cookie preferences</legend>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked disabled className="mt-0.5 size-4 accent-lime" />
            <span>
              <span className="font-semibold">Essential</span>
              <span className="block text-off-white/70">Needed for the site and enquiry form to work. Always on.</span>
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-0.5 size-4 accent-lime" />
            <span>
              <span className="font-semibold">Analytics</span>
              <span className="block text-off-white/70">Google Analytics via Tag Manager, to understand which pages help.</span>
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 size-4 accent-lime" />
            <span>
              <span className="font-semibold">Marketing</span>
              <span className="block text-off-white/70">Measures whether our adverts lead to enquiries. No form data is shared.</span>
            </span>
          </label>
        </fieldset>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {settings ? (
          <>
            <button type="button" className={`${btn} border-off-white/40 hover:border-off-white`} onClick={() => save(false, false)}>
              Reject all
            </button>
            <button type="button" className={`${btn} border-off-white bg-off-white text-ink hover:bg-off-white/90`} onClick={() => save(analytics, marketing)}>
              Save choices
            </button>
          </>
        ) : (
          <>
            <button type="button" className={`${btn} border-off-white/40 hover:border-off-white`} onClick={() => save(true, true)}>
              Accept
            </button>
            <button type="button" className={`${btn} border-off-white/40 hover:border-off-white`} onClick={() => save(false, false)}>
              Reject
            </button>
            <button type="button" className={`${btn} border-off-white/40 hover:border-off-white`} onClick={() => setSettings(true)}>
              Settings
            </button>
          </>
        )}
      </div>
    </div>
  );
}
