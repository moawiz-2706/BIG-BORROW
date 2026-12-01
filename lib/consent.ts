export type Consent = {
  v: 1;
  analytics: boolean;
  marketing: boolean;
  ts: string;
};

export const CONSENT_COOKIE = "tbb_consent";
export const OPEN_SETTINGS_EVENT = "tbb:open-cookie-settings";
export const CONSENT_CHANGED_EVENT = "tbb:consent-changed";

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
    ?.split("=")[1];
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Consent;
    return parsed.v === 1 ? parsed : null;
  } catch {
    return null;
  }
}

export function writeConsent(c: Omit<Consent, "v" | "ts">): Consent {
  const value: Consent = { v: 1, ...c, ts: new Date().toISOString() };
  const maxAge = 60 * 60 * 24 * 180; // 6 months, then ask again
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: value }));
  return value;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
