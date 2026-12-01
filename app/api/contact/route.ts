import { contactSchema } from "@/lib/enquiry-schema";
import { simpleFormHandler } from "@/lib/simple-form-handler";
import { clean } from "@/lib/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = simpleFormHandler({
  name: "contact",
  schema: contactSchema,
  subject: (d) => `[Website contact] ${clean(d.name, 120)}`,
  replyTo: (d) => d.email,
  toLines: (d) => [
    ["Name", clean(d.name, 120)],
    ["Email", d.email],
    ["Company", clean(d.company, 160) || "—"],
    ["Message", clean(d.message, 2000)],
  ],
});
