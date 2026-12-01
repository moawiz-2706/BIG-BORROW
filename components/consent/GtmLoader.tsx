"use client";

import { useEffect } from "react";
import { CONSENT_CHANGED_EVENT, readConsent, type Consent } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Loads GTM only AFTER the visitor accepts analytics or marketing cookies.
 * Consent Mode v2 is set to "denied" by default and updated from the stored choice.
 */
export function GtmLoader() {
  useEffect(() => {
    if (!GTM_ID) return;

    const apply = (c: Consent | null) => {
      if (!c || (!c.analytics && !c.marketing)) {
        if (window.gtag) {
          window.gtag("consent", "update", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
          });
        }
        return;
      }
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      if (!document.getElementById("gtm-script")) {
        window.gtag("consent", "default", {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
      }
      window.gtag("consent", "update", {
        analytics_storage: c.analytics ? "granted" : "denied",
        ad_storage: c.marketing ? "granted" : "denied",
        ad_user_data: c.marketing ? "granted" : "denied",
        ad_personalization: "denied",
      });
      if (!document.getElementById("gtm-script")) {
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        const s = document.createElement("script");
        s.id = "gtm-script";
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
        document.head.appendChild(s);
      }
    };

    apply(readConsent());
    const onChange = (e: Event) => apply((e as CustomEvent<Consent>).detail);
    window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
  }, []);

  return null;
}

/**
 * Fire a non-PII conversion event. Only the category is sent — never names,
 * emails, amounts or company details. No-op until consent has loaded GTM.
 */
export function trackEvent(event: "enquiry_submitted" | "generate_lead" | "enquiry_started", category?: string) {
  if (typeof window === "undefined" || !window.dataLayer) return;
  window.dataLayer.push({ event, enquiry_category: category ?? "unknown" });
}
