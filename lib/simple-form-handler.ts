import { NextResponse, type NextRequest } from "next/server";
import type { ZodTypeAny, z } from "zod";
import { fieldErrors } from "@/lib/enquiry-schema";
import { deliveryMode, env } from "@/lib/env";
import { verifyTurnstile } from "@/lib/turnstile";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { sendSimpleNotification } from "@/lib/email";

/** Shared handler for the partner + contact forms: validate, protect, email the team. */
export function simpleFormHandler<S extends ZodTypeAny>(opts: {
  name: string;
  schema: S;
  toLines: (d: z.output<S>) => [string, string][];
  subject: (d: z.output<S>) => string;
  replyTo: (d: z.output<S>) => string;
}) {
  return async function POST(req: NextRequest) {
    const ip = clientIp(req.headers);
    if (!rateLimit(`${opts.name}:${ip}`, 5).ok) {
      return NextResponse.json({ ok: false, message: "Too many attempts. Please try again later." }, { status: 429 });
    }
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
    }
    const parsed = opts.schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
    const d = parsed.data as z.output<S> & { website?: string; turnstileToken?: string };
    if (d.website) return NextResponse.json({ ok: true });
    if (!(await verifyTurnstile(d.turnstileToken ?? "", ip))) {
      return NextResponse.json({ ok: false, message: "We couldn't verify the security check. Please refresh and try again." }, { status: 400 });
    }

    const mode = !env.resendKey || !env.notifyEmail ? (deliveryMode() === "dev-log" ? "dev-log" : "misconfigured") : "live";
    if (mode === "dev-log") {
      console.info(`[${opts.name}:dev-log] received (not delivered — email not configured)`);
      return NextResponse.json({ ok: true, mode });
    }
    if (mode === "misconfigured") {
      return NextResponse.json(
        { ok: false, message: "This form isn't configured on this environment yet, so your message has NOT been sent. Please email hello@thebigborrow.com." },
        { status: 503 },
      );
    }
    try {
      await sendSimpleNotification(opts.subject(d), opts.toLines(d), opts.replyTo(d));
      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json({ ok: false, message: "We couldn't send your message. Please try again or email hello@thebigborrow.com." }, { status: 502 });
    }
  };
}
