import { Section, Text } from "@react-email/components";
import { EmailLayout, colors, h1, mono, p } from "./EmailLayout";
import type { EnquiryRecord } from "@/lib/monday";

const gbp = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);

export default function InternalNotification({ record }: { record: EnquiryRecord }) {
  const rows: [string, string][] = [
    ["Status", record.status],
    ["Reasons", record.eligibilityReasons.join("; ") || "—"],
    ["Category", record.category],
    ["Amount", gbp(record.amount)],
    ["Company", record.company],
    ["Reg. no.", record.companyNumber || "—"],
    ["Legal type", record.legalType],
    ["Borrower", record.borrowerType],
    ["Purpose", record.purpose],
    ["Repayment plan", record.exitPlan || "—"],
    ["Property", record.property || "—"],
    ["Timescale", record.timescale],
    ["Contact", `${record.contactName}, ${record.contactRole}`],
    ["Email", record.email],
    ["Phone", record.phone],
    ["Marketing consent", record.marketingConsent ? "Yes" : "No"],
    ["Source", [record.utmSource, record.utmMedium, record.utmCampaign].filter(Boolean).join(" / ") || "—"],
    ["Click ID", record.clickId || "—"],
    ["Landing page", record.landingPage || "—"],
    ["Referrer", record.referrer || "—"],
    ["Submitted", record.submittedAt.toISOString()],
  ];
  return (
    <EmailLayout preview={`${record.status}: ${record.reference} · ${record.company}`}>
      <Text style={{ ...p, fontFamily: mono, fontSize: 13 }}>
        <span style={{ backgroundColor: record.status === "Eligible" ? colors.lime : colors.stone, padding: "2px 6px" }}>{record.status}</span>{" "}
        {record.reference}
      </Text>
      <Text style={h1}>New enquiry: {record.company}</Text>
      <Section>
        <table cellPadding={0} cellSpacing={0} style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k}>
                <td style={{ padding: "8px 12px 8px 0", borderBottom: "1px solid #E2DDD1", fontFamily: mono, fontSize: 12, color: "#55524A", verticalAlign: "top", width: 130 }}>
                  {k}
                </td>
                <td style={{ padding: "8px 0", borderBottom: "1px solid #E2DDD1", fontSize: 14, lineHeight: "20px", color: colors.ink, whiteSpace: "pre-wrap" }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Text style={{ ...p, marginTop: 20, fontSize: 13 }}>
        Reminder: do not pass this enquiry to a brokerage until the borrower has received the disclosure email (brokerage name,
        referral remuneration and data-sharing basis). Manual review items must be checked by a person first.
      </Text>
    </EmailLayout>
  );
}
