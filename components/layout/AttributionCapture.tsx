"use client";

import { useEffect } from "react";
import { ATTRIBUTION_COOKIE, ATTRIBUTION_PARAMS } from "@/lib/attribution";

/**
 * First-party attribution: on landing, stores UTMs / gclid / fbclid, the landing
 * page and referrer in a strictly-necessary first-party cookie used only to tell
 * us where an enquiry came from. Never sent to ad platforms.
 * Latest campaign touch wins; landing page/referrer kept from the first visit in a session.
 */
export function AttributionCapture() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasCampaign = ATTRIBUTION_PARAMS.some((p) => params.get(p));
    const existing = document.cookie.split("; ").find((c) => c.startsWith(`${ATTRIBUTION_COOKIE}=`));
    if (existing && !hasCampaign) return;

    const data: Record<string, string> = {};
    for (const p of ATTRIBUTION_PARAMS) {
      const v = params.get(p);
      if (v) data[p] = v.slice(0, 200);
    }
    data.landing_page = window.location.pathname.slice(0, 300);
    if (document.referrer) {
      try {
        const ref = new URL(document.referrer);
        if (ref.host !== window.location.host) data.referrer = `${ref.origin}${ref.pathname}`.slice(0, 300);
      } catch {
        /* ignore */
      }
    }
    data.first_seen = new Date().toISOString();
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(data))}; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax${secure}`;
  }, []);
  return null;
}
