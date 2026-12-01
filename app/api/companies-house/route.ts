import { NextResponse, type NextRequest } from "next/server";
import { env } from "@/lib/env";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { COMPANY_NUMBER_RE } from "@/lib/enquiry-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Optional Companies House lookup. Returns { found:false } when no key is configured. */
export async function GET(req: NextRequest) {
  const number = (req.nextUrl.searchParams.get("number") ?? "").toUpperCase().replace(/\s/g, "");
  if (!env.companiesHouseKey || !COMPANY_NUMBER_RE.test(number)) return NextResponse.json({ found: false });
  if (!rateLimit(`ch:${clientIp(req.headers)}`, 20, 10 * 60 * 1000).ok) return NextResponse.json({ found: false }, { status: 429 });

  try {
    const res = await fetch(`https://api.company-information.service.gov.uk/company/${encodeURIComponent(number)}`, {
      headers: { Authorization: `Basic ${Buffer.from(`${env.companiesHouseKey}:`).toString("base64")}` },
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 86400 },
    });
    if (!res.ok) return NextResponse.json({ found: false });
    const j = (await res.json()) as { company_name?: string; company_status?: string; type?: string };
    return NextResponse.json({
      found: true,
      name: j.company_name ?? "",
      status: j.company_status ? j.company_status.replace(/-/g, " ") : "",
      type: j.type ?? "",
    });
  } catch {
    return NextResponse.json({ found: false });
  }
}
