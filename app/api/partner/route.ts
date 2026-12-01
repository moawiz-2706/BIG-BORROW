import { partnerSchema } from "@/lib/enquiry-schema";
import { simpleFormHandler } from "@/lib/simple-form-handler";
import { clean } from "@/lib/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = simpleFormHandler({
  name: "partner",
  schema: partnerSchema,
  subject: (d) => `[Partner enquiry] ${clean(d.firmName, 120)} (${d.partnerType})`,
  replyTo: (d) => d.email,
  toLines: (d) => [
    ["Firm", clean(d.firmName, 160)],
    ["Type", d.partnerType],
    ["Name", clean(d.name, 120)],
    ["Email", d.email],
    ["Phone", clean(d.phone, 40) || "—"],
    ["Message", clean(d.message, 2000)],
  ],
});
