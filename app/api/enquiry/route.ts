import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema, fieldErrors } from "@/lib/enquiry-schema";
import { assessEligibility } from "@/lib/eligibility";
import { createReference } from "@/lib/reference";
import { createMondayItem, type EnquiryRecord } from "@/lib/monday";
import { sendAcknowledgement, sendInternalNotification } from "@/lib/email";
import { deliveryMode, missingDeliveryConfig } from "@/lib/env";
import { verifyTurnstile } from "@/lib/turnstile";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { clean, redact } from "@/lib/sanitize";
import { ATTRIBUTION_COOKIE, parseAttributionCookie } from "@/lib/attribution";
import { categoryBySlug } from "@/content/categories";
import { borrowerTypeLabels } from "@/lib/enquiry-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  const limit = rateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return json({ ok: false, message: "Too many attempts. Please wait a few minutes and try again." }, 429);
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > 20_000) return json({ ok: false, message: "Request too large." }, 413);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  // Individuals / sole traders: out of scope. Nothing is stored, logged or sent.
  if (typeof body === "object" && body && (body as { borrowerType?: string }).borrowerType === "individual") {
    return json({ ok: false, outOfScope: true }, 200);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, errors: fieldErrors(parsed.error) }, 422);
  }
  const e = parsed.data;

  // Honeypot: pretend success, store nothing.
  if (e.website) return json({ ok: true, reference: "TBB-00000" });

  if (!(await verifyTurnstile(e.turnstileToken, ip))) {
    return json({ ok: false, message: "We couldn't verify the security check. Please refresh the page and try again." }, 400);
  }

  const eligibility = assessEligibility({
    borrowerType: e.borrowerType,
    amount: e.amount,
    companyNumber: e.companyNumber,
    occupancy: e.occupancy,
    personalBorrowing: e.personalBorrowing,
  });
  if (eligibility.status === "Out of scope") return json({ ok: false, outOfScope: true }, 200);

  const attr = parseAttributionCookie(req.cookies.get(ATTRIBUTION_COOKIE)?.value);
  const reference = createReference();
  const record: EnquiryRecord = {
    reference,
    status: eligibility.status,
    eligibilityReasons: eligibility.reasons,
    category: categoryBySlug(e.category)?.name ?? e.category,
    amount: e.amount,
    company: clean(e.companyName, 160),
    companyNumber: e.companyNumber,
    legalType: e.legalType,
    borrowerType: borrowerTypeLabels[e.borrowerType],
    purpose: clean(e.purpose, 1500),
    exitPlan: clean(e.exitPlan, 1000),
    property: [e.propertyType, clean(e.propertyLocation, 120), e.propertyValue ? `£${e.propertyValue.toLocaleString("en-GB")}` : ""]
      .filter(Boolean)
      .join(" · "),
    timescale: e.timescale,
    contactName: clean(`${e.firstName} ${e.lastName}`, 160),
    contactRole: clean(e.role, 120),
    email: e.email,
    phone: clean(e.phone, 40),
    marketingConsent: e.marketingConsent === true,
    utmSource: attr.utm_source ?? "",
    utmMedium: attr.utm_medium ?? "",
    utmCampaign: attr.utm_campaign ?? "",
    clickId: attr.gclid ? `gclid:${attr.gclid}` : attr.fbclid ? `fbclid:${attr.fbclid}` : "",
    landingPage: attr.landing_page ?? clean(e.landingPage, 300),
    referrer: attr.referrer ?? "",
    submittedAt: new Date(),
    referralStatus: "New",
  };

  const mode = deliveryMode();

  if (mode === "dev-log") {
    console.info("[enquiry:dev-log] not delivered — missing", missingDeliveryConfig().join(", "), redact({ ...record }));
    return json({ ok: true, reference, mode });
  }

  if (mode === "misconfigured") {
    console.error("[enquiry] delivery not configured:", missingDeliveryConfig().join(", "));
    return json(
      {
        ok: false,
        message:
          "Our enquiry system isn't configured on this environment yet, so your enquiry has NOT been sent. Please email hello@thebigborrow.com instead.",
      },
      503,
    );
  }

  // Live: Monday is the system of record. If it fails, tell the user — never drop silently.
  try {
    await createMondayItem(record);
  } catch {
    // Last resort: try to get the enquiry to a human by email before failing.
    try {
      await sendInternalNotification({ ...record, status: `${record.status} — NOT IN MONDAY` });
      await sendAcknowledgement(record, clean(e.firstName, 80)).catch(() => undefined);
      return json({ ok: true, reference });
    } catch {
      return json(
        { ok: false, message: "We couldn't send your enquiry just now. Please try again in a few minutes, or email hello@thebigborrow.com." },
        502,
      );
    }
  }

  // Emails are best-effort once the record is safely in Monday.
  const results = await Promise.allSettled([sendAcknowledgement(record, clean(e.firstName, 80)), sendInternalNotification(record)]);
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[enquiry] email ${i === 0 ? "acknowledgement" : "internal"} failed for ${reference}`);
  });

  return json({ ok: true, reference });
}
