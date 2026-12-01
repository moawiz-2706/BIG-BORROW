import { Link, Section, Text } from "@react-email/components";
import { EmailLayout, button, colors, h1, mono, p } from "./EmailLayout";
import { site } from "@/content/site";

/**
 * Enquiry received — 100% Sage. Confirms receipt, sets expectations, repeats what
 * we do and don't do. NEVER promises an outcome or a timescale for funding.
 */
export default function Acknowledgement({ firstName = "[FIRST NAME]", reference = "TBB-00000" }: { firstName?: string; reference?: string }) {
  return (
    <EmailLayout preview={`We've received your enquiry. Reference ${reference}.`}>
      <Text style={h1}>Thanks, {firstName}. We&apos;ve got your enquiry.</Text>
      <Text style={{ ...p, fontFamily: mono, fontSize: 14 }}>
        Reference <span style={{ backgroundColor: colors.ink, color: colors.lime, padding: "2px 6px" }}>{reference}</span>
      </Text>
      <Text style={p}>Here&apos;s what happens next and who will see your details.</Text>
      <Section style={{ borderTop: "1px solid #E2DDD1", paddingTop: 12 }}>
        <Text style={p}>
          <strong>1. We review it for fit.</strong> A member of our team reads every enquiry. We may contact you if we need
          anything else.
        </Text>
        <Text style={p}>
          <strong>2. We tell you who, and how we&apos;re paid.</strong> If your enquiry suits a specialist commercial finance
          brokerage, we&apos;ll tell you which one, the referral fee they pay us if a transaction completes, and how your data
          will be shared.
        </Text>
        <Text style={p}>
          <strong>3. Nothing is passed on without that step.</strong> If your enquiry isn&apos;t a fit, we&apos;ll tell you.
        </Text>
      </Section>
      <Text style={p}>
        Terms are always set by lenders, case by case. We don&apos;t lend, give advice or make lending decisions.
      </Text>
      <Section style={{ margin: "8px 0 24px" }}>
        <Link href={`${site.url}/how-it-works`} style={button}>
          See what happens next →
        </Link>
      </Section>
      <Text style={{ ...p, fontSize: 13, color: "#55524A" }}>
        Please quote your reference if you contact us. If you didn&apos;t make this enquiry, reply to this email and
        we&apos;ll delete it.
      </Text>
    </EmailLayout>
  );
}
