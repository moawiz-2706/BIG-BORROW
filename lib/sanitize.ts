/** Strip control characters and angle brackets from free text before it leaves our server. */
export function clean(input: string | undefined | null, max = 2000): string {
  if (!input) return "";
  return input
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, max);
}

/** Redact PII for logs: keep shape only. */
export function redact(obj: Record<string, unknown>): Record<string, unknown> {
  const keep = new Set(["category", "borrowerType", "legalType", "timescale", "occupancy", "personalBorrowing", "status", "reference"]);
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, keep.has(k) ? v : v ? "[redacted]" : v]));
}
