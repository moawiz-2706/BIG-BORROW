import { env } from "@/lib/env";

/** Verify a Turnstile token server-side. Skipped (true) when no secret is configured. */
export async function verifyTurnstile(token: string, ip?: string): Promise<boolean> {
  if (!env.turnstileSecret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret: env.turnstileSecret, response: token });
    if (ip && ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    const j = (await res.json()) as { success?: boolean };
    return j.success === true;
  } catch {
    return false;
  }
}
